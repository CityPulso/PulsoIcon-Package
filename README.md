<p align="center">
  <img src="./logo.png" alt="PulsoIcon" width="160" />
</p>

<h1 align="center">PulsoIcon</h1>

<p align="center">
  <strong>10380 animated icons. Every one has its own motion.</strong><br />
  For React, Vue, Svelte, Solid, Preact, Angular, Astro, Jetpack Compose and SwiftUI. Icons come alive on hover; in React they replace lucide-react in one line.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/pulsoicon-react"><img src="https://img.shields.io/npm/v/pulsoicon-react?color=f2552c" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/pulsoicon-react"><img src="https://img.shields.io/npm/dm/pulsoicon-react?color=f2552c" alt="npm downloads" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/npm/l/pulsoicon-react?color=f2552c" alt="license" /></a>
</p>

<p align="center">
  <a href="https://pulsoicon.com"><strong>pulsoicon.com</strong></a>: browse all icons, try them live and copy the code ·
  <a href="https://pulsoicon.com/playground">Playground</a> ·
  <a href="https://pulsoicon.com/docs">Documentation</a>
</p>

<p align="center">
  <strong>Docs:</strong>
  <a href="./packages/react/README.md">React</a> ·
  <a href="./packages/vue/README.md">Vue</a> ·
  <a href="./packages/svelte/README.md">Svelte</a> ·
  <a href="./packages/solid/README.md">Solid</a> ·
  <a href="./packages/preact/README.md">Preact</a> ·
  <a href="./packages/angular/README.md">Angular</a> ·
  <a href="./packages/astro/README.md">Astro</a> ·
  <a href="./kotlin/README.md">Android (Compose)</a> ·
  <a href="./swift/README.md">iOS / macOS (SwiftUI)</a> ·
  <a href="./packages/core/README.md">Core data</a>
</p>

---

<p align="center">
  <img src="./PulsoIcon_README_Loop.gif" alt="PulsoIcon icons animating on hover" width="720" />
</p>

A bell rings. A calendar lifts its rings. A trash can opens its lid. A clock's hand goes round.

PulsoIcon gives every icon a motion written for that icon, not one effect stamped on all of them. At rest each icon is a clean 24×24 icon; it plays when someone hovers or focuses the button, link or tab it sits in.

Every one of the 10380 motions is written for this set. About 3,700 icons are drawn here, including the line-art brand logos; the rest build on the shapes of [Lucide](https://lucide.dev), [Tabler Icons](https://tabler.io/icons) and [Iconoir](https://iconoir.com), which are credited in [LICENSE](./LICENSE).

## Why PulsoIcon

- **10380 icons, each with its own motion**:
  - **About 3,700 drawn for this set**: about 2,770 line-art brand logos (CityPulso, GitHub, Slack, Spotify, OpenAI, Claude, TikTok, VS Code, Google Drive, …, most drawn after the logos collected by [Simple Icons](https://simpleicons.org)) and around 900 other icons, including lowercase a–z, animals, sports, 3D tools and icons drawn after [Phosphor](https://phosphoricons.com).
  - **Built on open icon sets**: all 2020 [Lucide](https://lucide.dev) icons (as of 1.68), plus the shapes of [Tabler Icons](https://tabler.io/icons) (3.61, including 269 brand logos) and [Iconoir](https://iconoir.com) (7.12).
  - **3047 brand logos** in all.
- **Switch in one line** (React): the component names of lucide-react up to 1.68 (`Calendar`, `CalendarIcon`, aliases such as `AlertCircle`) and its everyday props (`size`, `color`, `strokeWidth`, `absoluteStrokeWidth`, `className`). Usually you only change the import; `ref` gives the animation handle, not the `<svg>` element.
- **Ships only what you use**: every icon is its own module and the package is side-effect free, so bundlers keep the icons you import and drop the rest. Three React icons add about 25 kB minified (10 kB gzipped). They are played by `animate()` from [Motion](https://motion.dev), which adds about 81 kB minified (31 kB gzipped) to an app that does not use it yet.
- **Plays where people point**: hover or focus anywhere on a button, link, label, tab or menu item and its icon plays.
- **Respects reduced motion**: nothing moves when the system asks for less motion.
- **Every platform, one source**: React, Vue, Svelte, Solid, Preact, Angular, Astro, Jetpack Compose and SwiftUI draw the same icons with the same motion and take the same props.

## Packages

One version number covers every package.

| Platform                  | Install                                                                                  | Guide                                          |
| ------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------- |
| React 18+                 | `npm install pulsoicon-react`                                                            | [React README](./packages/react/README.md)     |
| Vue 3.5+                  | `npm install pulsoicon-vue`                                                              | [Vue README](./packages/vue/README.md)         |
| Svelte 5                  | `npm install pulsoicon-svelte`                                                           | [Svelte README](./packages/svelte/README.md)   |
| Solid 1.8 – 1.9           | `npm install pulsoicon-solid`                                                            | [Solid README](./packages/solid/README.md)     |
| Preact 10.11+             | `npm install pulsoicon-preact`                                                           | [Preact README](./packages/preact/README.md)   |
| Angular 19+               | `npm install pulsoicon-angular`                                                          | [Angular README](./packages/angular/README.md) |
| Astro 5+                  | `npm install pulsoicon-astro`                                                            | [Astro README](./packages/astro/README.md)     |
| Android (Jetpack Compose) | `implementation("com.citypulso:pulsoicon-compose:<version>")`                            | [Android README](./kotlin/README.md)           |
| iOS / macOS (SwiftUI)     | `.package(url: "https://github.com/CityPulso/PulsoIcon-Package.git", from: "<version>")` | [iOS / macOS README](./swift/README.md)        |
| Any other framework       | `npm install pulsoicon-core`                                                             | [Core README](./packages/core/README.md)       |

Each guide has the install, a quick start, every prop and how to play icons from code on that platform.

`pulsoicon-core` holds the icon data the web packages share; they install it for you. Until 5.2.1 the React package was called `pulsoicon`; from 6.0.1 it is `pulsoicon-react` (only the import changes).

## Quick start

React ([full guide](./packages/react/README.md)):

```tsx
import { Bell, Trash2 } from "pulsoicon-react";

<button><Bell size={20} /> Notifications</button>
<button><Trash2 color="crimson" strokeWidth={1.5} /> Delete</button>
```

Vue ([full guide](./packages/vue/README.md)):

```vue
<script setup lang="ts">
import { Bell } from "pulsoicon-vue";
</script>

<template>
  <button><Bell :size="20" /> Notifications</button>
</template>
```

Svelte ([full guide](./packages/svelte/README.md)):

```svelte
<script lang="ts">
  import { Bell } from "pulsoicon-svelte";
</script>

<button><Bell size={20} /> Notifications</button>
```

Solid ([full guide](./packages/solid/README.md)) and Preact ([full guide](./packages/preact/README.md)) take the same JSX as React, imported from `pulsoicon-solid` or `pulsoicon-preact`.

Angular ([full guide](./packages/angular/README.md)):

```ts
import { Bell, PulsoIconComponent } from "pulsoicon-angular";

@Component({
  imports: [PulsoIconComponent],
  template: `<button><pulso-icon [icon]="Bell" size="20" /> Notifications</button>`,
})
export class Toolbar {
  protected readonly Bell = Bell;
}
```

Astro ([full guide](./packages/astro/README.md)):

```astro
---
import Bell from "pulsoicon-astro/icons/bell";
---

<button><Bell size={20} /> Notifications</button>
```

Jetpack Compose ([full guide](./kotlin/README.md)):

```kotlin
val interactions = remember { MutableInteractionSource() }
IconButton(onClick = { /* … */ }, interactionSource = interactions) {
    PulsoIcon(PulsoIcons.Bell, contentDescription = "Notifications", interactionSource = interactions)
}
```

SwiftUI ([full guide](./swift/README.md)):

```swift
Button { /* … */ } label: {
    Label { Text("Notifications") } icon: { PulsoIconView(.bell, size: 20) }
}
```

Hover the button (press it, on Android) and its icon plays.

## Props

Every package takes the same props, with the same defaults and meaning (Kotlin and Swift spell the types their own way).

| Prop                  | Type               | Default        | Description                                                                                    |
| --------------------- | ------------------ | -------------- | ---------------------------------------------------------------------------------------------- |
| `size`                | `number \| string` | `24`           | Width and height                                                                               |
| `color`               | `string`           | `currentColor` | Stroke colour, and fill colour when `solid`                                                    |
| `strokeWidth`         | `number \| string` | `2`            | Stroke width on the 24-unit grid                                                               |
| `absoluteStrokeWidth` | `boolean`          | `false`        | Keep the stroke the same number of pixels at any size                                          |
| `solid`               | `boolean`          | `false`        | Filled icon instead of outline (see [Solid icons](#solid-icons))                               |
| `animated`            | `boolean`          | `true`         | `false` makes the icon fully static: nothing plays it, not even the ref or `play`              |
| `autoAnimated`        | `boolean`          | `true`         | Play the built-in hover / focus trigger. `false` turns that off; the ref and `play` still work |
| `play`                | `boolean`          |                | `true` plays the motion, `false` returns to rest. Works with or without `autoAnimated`         |

On the web, any other SVG attribute (`className` / `class`, `style`, `aria-label`, …) is passed to the `<svg>`. Icons render with `aria-hidden="true"`; give the surrounding button or link a label.

## When the animation plays

On the web, an icon plays when the pointer enters, or focus moves into, its closest `button`, `a`, `label`, `summary`, `[role="button"]`, `[role="link"]`, `[role="tab"]` or `[role="menuitem"]`. If there is none, the icon plays on its own hover.

Any other element can become the trigger with `data-icon-trigger`:

```tsx
<div className="card" data-icon-trigger>
  <MapPin /> 3 venues near you
</div>
```

On Android the icon plays with the control whose `interactionSource` you pass; on Apple platforms, while a pointer hovers it. Everywhere, `play` and the handle (`ref`, `bind:this`, `rememberPulsoIconHandle()`, `PulsoIconHandle`) play it from code, and nothing moves when the system asks for reduced motion.

## Solid icons

`solid` draws the filled version of an icon, in `color`:

```tsx
<Heart solid color="crimson" />
```

Most solid drawings are derived from the outline: closed shapes are filled, a body opened for a badge is filled with a bite taken out where the badge sits, an "-off" icon is its whole shape with the slash cut through it, and inner lines are cut out of the fill so the details stay visible. Letters, digits and plain lines stay strokes. About 1,550 icons have a `solid` list of their own in their source file: about 980 drawn from the regions their outline encloses (`npx tsx scripts/solid-regions.ts`, for bodies made of several strokes), and about 500 taken from the [Tabler](https://tabler.io/icons) filled set or the [Phosphor](https://phosphoricons.com) fill weight (marked with a "Solid from …" comment where the licence asks for it). `preview/shared/solid-review.json` records which solids have been checked. Motions that draw a stroke on (`draw`, `redraw`, …) pop in instead on filled shapes.

## Finding icons

### Other names

Icons also answer to the names other icon sets use: `Gear` is `Settings`, `Magnifier` is `Search`, `Cart` is `ShoppingCart`, `World` is `Globe`, `DotsHorizontal` is `Ellipsis`, and so on. Every icon is also exported with an `Icon` suffix (`BellIcon`).

### Brand logos

Brand icons start with `Brand` (`BrandGithub`, `BrandSlack`, `BrandOpenai`, …). The brands added up to 3.1 are also exported without the prefix (`Github`, `Slack`); the ones added in 4.0 only with it, because many brand names are ordinary words. They are simplified line drawings made for this set, most of the newer ones drawn after the logos collected by [Simple Icons](https://simpleicons.org).

All product names, logos and brands are the property of their respective owners and are used here only to refer to those products or services. Their use does not imply endorsement. Follow each brand's own guidelines when you use its logo.

### All icons at once

Every icon also has a kebab-case name (`party-popper`), the same on every platform, for storing on your data. The web packages export `ICONS` / `ICON_NAMES` from `<package>/all`, the names alone from `<package>/names` and one icon from `<package>/icons/<name>`; Compose has `PulsoIcons.byKey("party-popper")` and SwiftUI `PulsoIcon.byKey("party-popper")`.

## Report a wrong icon

If an icon is drawn wrong, a brand logo doesn't match the real one, or a motion looks off, please email
**citypulso@gmail.com** with the icon name (for example `brand-avianca`) and, if you can, a screenshot or a link
to the correct logo. Issues on GitHub are welcome too.

## Contributing

```bash
npm install
npm run preview          # every gallery at once: React :10205, Vue :10206, Svelte :10207, Solid :10208,
                         # Preact :10209, Angular :10210, Astro :10211 (npm run preview -- vue for just one)
npm run gen              # after editing an icon: rewrites every platform's icon files from packages/core
npm test
npm run build
```

Each icon is one data file in `packages/core/src/icons/<name>.ts`, shared by every platform: the shapes of the icon and, for each shape, an optional motion (`r` recipe from `packages/core/src/recipes.ts`, `d` delay, `x`/`y` direction, `a` amplitude, `o` pivot point on the 24×24 grid). Edit that file to change how an icon moves, then run `npm run gen`. Other names live in `packages/core/src/aliases.ts`.

| Folder                                                        | What                                                                               |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `packages/core`                                               | `pulsoicon-core`: the icons, recipes, solid drawings and the framework-free player |
| `packages/react`, `vue`, `svelte`, `solid`, `preact`, `astro` | The web packages; their icon files are generated and committed                     |
| `packages/angular`                                            | The Angular library, built by @angular/build:library; npm publishes its `dist/`    |
| `kotlin/`                                                     | The Android library (Gradle); `icons/` is generated and committed                  |
| `swift/` and `Package.swift`                                  | The Swift package; `Icons/` is generated and committed                             |
| `preview/`                                                    | One gallery per web framework; `preview/shared` holds what they share              |

The Kotlin and Swift recipes are written by hand; their tests check them against `packages/core` (`kotlin/`: `./gradlew :pulsoicon:testDebugUnitTest`; Swift: `swift test`). `npm run test:browser` plays icons in Chromium through React, Vue, Svelte, Solid and Preact side by side and checks that they move the same.

### Releasing

`package.json` at the root holds the one version of every package, and it is the only place to change it: CI copies it into the eight package manifests before it tests and publishes (`npm run set-version -- 6.1.0` does the same locally). Push the new version to `main` and CI publishes the npm packages and the Maven artifact that are not out yet, then builds the compiled Swift package (`PulsoIcon.xcframework`), puts it on the GitHub release `6.1.0` and tags it for Swift Package Manager.

## Inside CityPulso / 在 CityPulso 里

CityPulso 的所有客户端图标都来自这里，版本号在根目录 `package.json`（现在 7.0.1）。

| 使用方                                                     | 怎么接                                                                                                                              |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| PulsoLink-Package、PulsoFluid                              | 只在 `peerDependencies` 写 `pulsoicon-react`，不自带图标代码                                                                        |
| PulsoLink-WEB、PulsoLoop-WEB、PulsoNear-WEB、CityPulso-WEB | 各自安装 `pulsoicon-react`（`pulsoicon-core` 随它安装，不单独写）；运行时不 import `pulsoicon-react/all` / `/names`                 |
| CityPulso-Android                                          | `gradle/libs.versions.toml` 的 `pulsoiconCompose`，`:pulsokit` 的 `api` 依赖；页面用 kit 的 `com.citypulso.pulsokit.icon.PulsoIcon` |
| CityPulso-Ios                                              | `PulsoKit/Package.swift` 的 `PulsoIcon` 远程包（`exact:`），页面用 `PulsoIconImage`                                                 |

- 预览端口：React 10205、Vue 10206、Svelte 10207 在 CityPulso 前端 dev 端口段里登记（`.claude/CLAUDE.md`）；Solid / Preact / Angular / Astro 默认 10208–10211，可以用 `.env` 的 `PULSOICON_PORT_<FRAMEWORK>` 改（见 `.env.example`）。
- 测试都在 `tests/`：`tests/unit`（每个框架 + `structure.test.ts`）、`tests/e2e/motion`（`npm run test:browser`）、`tests/config`。
- 发布由用户做：改版本推到 `main`，`.github/workflows/ci.yml` 发 npm（Trusted Publishing）、Maven Central，再把编译好的 `PulsoIcon.xcframework` 放到 GitHub Release 并打 SwiftPM 标签。
- 新图标在这里做，发布后各 WEB 升级 `pulsoicon-react`、Android 升级 `pulsoiconCompose`。规则见 [`../../.claude/rules/frontend/toolchain.md`](../../.claude/rules/frontend/toolchain.md)。

All CityPulso clients take their icons from this repo: the Package and PulsoFluid declare `pulsoicon-react` as a peer, the four WEBs install it, Android uses `pulsoicon-compose` through `:pulsokit`, iOS the Swift package through `PulsoKit`. React / Vue / Svelte previews sit on the registered CityPulso ports 10205–10207; the other galleries default to 10208–10211.

## License

PulsoIcon is open source under the [ISC license](./LICENSE) © CityPulso.

### What is ours, and what comes from other icon sets

| Part                                                                        | Origin                                                                           |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Every animation (how each icon moves)                                       | Written for PulsoIcon                                                            |
| Runtime code (every package's components, triggers, motion recipes)         | Written for PulsoIcon                                                            |
| About 3,700 icons, including about 2,770 line-art brand logos               | Drawn for PulsoIcon                                                              |
| Shapes of the 2020 Lucide icons                                             | Based on [Lucide](https://lucide.dev) (ISC; some derived from Feather, MIT)      |
| Shapes of the icons marked "Adapted from Tabler Icons"                      | Based on [Tabler Icons](https://tabler.io/icons) (MIT)                           |
| Shapes of the icons marked "Adapted from Iconoir"                           | Based on [Iconoir](https://iconoir.com) (MIT)                                    |
| Five icons marked "Adapted from Hugeicons"                                  | Adapted from [Hugeicons](https://hugeicons.com) (MIT)                            |
| Icons marked "Drawn after Phosphor Icons"                                   | Redrawn after [Phosphor](https://phosphoricons.com) shapes (MIT)                 |
| Solid shapes marked "Solid from Tabler Icons" / "Solid from Phosphor Icons" | Taken from the Tabler filled set and the Phosphor fill weight (MIT)              |
| Brand icons marked "Drawn after Simple Icons"                               | Drawn after the logos collected by [Simple Icons](https://simpleicons.org) (CC0) |

Icons based on or drawn after Tabler Icons, Iconoir, Hugeicons, Phosphor or Simple Icons name their source in a comment at the top of their file; the Lucide icons keep their Lucide names. The full license texts are in [LICENSE](./LICENSE).

### Using PulsoIcon in your project

You may use PulsoIcon freely, including in commercial and closed-source products. The one condition, from ISC and the MIT licenses of the sets above, is the notice:

- **If you ship PulsoIcon** (in an app, a website bundle, a template or a library of your own), include PulsoIcon's [LICENSE](./LICENSE) file with it, for example on your "open-source licenses" or "third-party notices" page or in a `THIRD_PARTY_NOTICES` file. It already contains the notices of Lucide, Tabler Icons, Iconoir, Hugeicons and Phosphor.
- **If you copy or modify icons** from PulsoIcon into your own set, keep the source comment at the top of each file, and keep the LICENSE notices.
- You don't have to credit PulsoIcon inside your product's interface, although a link is always appreciated.

Brand logos are trademarks of their owners. Using a brand icon doesn't imply endorsement, and you should follow each brand's own guidelines.
