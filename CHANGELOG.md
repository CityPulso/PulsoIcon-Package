# Changelog

## 7.0.1

### Changed

- **Swift: the package is downloaded already compiled.** Swift Package Manager used to fetch the sources, so every app
  compiled all 10380 icons again in each release build. A release now carries `PulsoIcon.xcframework` (iOS, Mac Catalyst,
  macOS, tvOS, watchOS, visionOS) and the package points at it. Installing it and the code that uses it stay the same.
- **Swift: compiling from source is about ten times faster.** `byKey` was one `switch` over 10,000 strings, which the
  optimizer alone spent most of the build on; it now finds the icon's position first. The results are the same.

### Fixed

- **Swift: the package builds for tvOS and watchOS.** It used `onHover`, which those two do not have.

The web and Android packages have no changes; they are released under the same version.

## 7.0.0

### Solid drawings

Every solid drawing was looked at next to its outline, all 10380 of them, and about 2900 were redrawn. An icon's solid
is now the filled version of the same icon, not just its closed shapes filled in.

- **A body opened for a badge is filled.** A calendar, bell, camera, file, folder, cloud, heart, flag or building with a
  plus, check, arrow or other badge at its corner used to stay an outline, because the gap left for the badge made it an
  open path. It is now the filled body with a bite taken out where the badge sits (about 1250 icons).
- **"-off" icons are the whole shape, filled, with the slash cut through it.** The slash breaks the outline into runs;
  they are joined across the gaps the slash makes.
- **A body under a lid, a cap or a round top is filled**: boxes, jars, bottles, clipboards, cylinders and the
  `database-*` family.
- **Bodies made of several strokes are filled** (about 980 icons): vehicles, pots, houses, beds, birds, brains, tools,
  and brand marks made of separate blocks or dots. Their solid is drawn from the regions the outline really encloses
  (`scripts/solid-regions.ts`), with the inner strokes cut out as white lines. The same tool closes a body around a corner badge
  (`badge=`) and joins the ends of an open shape (`close=`).
- **Lines stay lines.** A padlock's shackle and other handles are no longer filled into a dome, the arc an arrow leaves
  or lands on is no longer a half disc, note stems keep their beams, and the `percentage-*` pies, Olympic rings and
  degree signs keep their shape.
- **Letters and digits stay strokes** in more icons (`at-sign`, `automatic-gearbox`, `exposure-0`, `file-digit`,
  several brand wordmarks), while a box or badge around a letter is filled.
- About 190 solid drawings borrowed from other sets, which showed a different design from the outline, were dropped: the
  solid now follows the outline.
- `augmented-reality` and `augmented-reality-off` draw their cube as one filled hexagon with its inner edges cut out;
  `atom-off` keeps its cut orbits.
- **A shape the outline leaves open is closed before it is filled**: a ring broken for a check mark, a dome with no
  floor, a cat's silhouette (`brand-github`, `brand-norton`, `brand-mamp`, `thinking-low`, `wallet-minimal`).
- Icons that would lose their meaning when filled stay strokes: `half-note`, the `transform-point-*` handles (one is
  filled, three are hollow), overlapping rings and a few brand marks made of lines.
- The review state of every solid is in `preview/shared/solid-review.json` and shows in the preview; none is left
  marked `todo`.

This is a major version because solid icons look different; props, names and outline drawings are unchanged.

### Added

- **425 more icons (10380 in all)**, built on the shapes [Tabler Icons](https://tabler.io/icons) added between 3.51
  and 3.61, each with its motion, on every platform:
  - Badge families: `-flame` (41), `-key` (39), `-spark` (30) and `-pin` (29) icons, and the `bolt`, `cancel`, `check`,
    `code`, `cog`, `dollar`, `down`, `up`, `exclamation`, `question`, `heart`, `pause`, `search`, `share`, `star`, `x` and
    `ai` versions of `bookmark`, `building`, `cash`, `cash-banknote`, `database`, `file-text`, `link`, `shopping-bag`,
    `table`, `tag` and `users`. The badge moves the way it does in the families the set already had.
  - 41 circuit symbols (`circuit-led`, `circuit-transformer`, `circuit-mosfet-n`, `circuit-opamp`, …), the eight moon
    phases (`moon-new` … `moon-waning-crescent`), planet and aspect glyphs (`mercury`, `jupiter`, `saturn`, `uranus`,
    `neptune`, `pluto`, `conjunction`, `opposition`, `lunar-node`), trailers, distribution curves, `border-all-*`,
    `square-corner-*`, `sort-off`, `text-height`, `text-width`, `tray-empty`, `tray-filled`, `gift-open`, `starburst`
    and others.
  - Five brand logos: `brand-cohere`, `brand-fedora`, `brand-nginx`, `brand-stability-ai`, `brand-tabler`.
- Two more names for icons the set already had: `MuscleBicep` is `BicepsFlexed`, `BrandBash` is `BrandGnuBash`.

### Changed

- **pulsoicon-react is much smaller.** It now renders the same resting frame and uses the same player from
  `pulsoicon-core` as the Vue, Svelte, Solid, Preact and Astro packages, instead of Motion's React components. Three
  icons with Motion included went from 176 kB to 106 kB minified (64 kB to 40 kB gzipped). Icons look and move the same,
  and props, the ref handle and `play` are unchanged. `motion` is still the peer dependency; `motion/react` is no
  longer loaded.
- **pulsoicon-react accepts every SVG event prop again**: `onAnimationStart`, `onAnimationEnd`, `onAnimationIteration`,
  `onDrag`, `onDragStart` and `onDragEnd` were left out of the types because Motion's components used those names.
- **Motion 12.0.8 is the oldest supported Motion** (the peer range was `>=12.0.0`). With Motion 12.0.0 to 12.0.6,
  `animate()` does not move, turn or scale SVG elements, so most icons stood still. Motion 13, 14 and 15 are unchanged.
- **pulsoicon-solid declares SolidJS 1.8 – 1.9** (`^1.8.0`; it was `>=1.8.0`). Solid 2 moved the APIs the package is
  built on, and npm now installs Solid 2 by default, which did not work. Solid 2 is not supported yet.
- Android: the Maven Central release carries an empty javadoc jar. The generated HTML was 31 MB of a 57 MB release and
  said nothing the sources jar does not; a release is now 25 MB.
- Releasing: the version is written only in the root `package.json`; CI copies it into the eight npm packages before
  it tests and publishes, so a release can no longer fail because a package was left on the old version.

### Fixed

- **`await startAnimation()` always continues.** In every web package, the promise of a play that was cut short (the
  icon was played again, sent back to rest with `stopAnimation()`, switched to `animated={false}` or removed) never
  settled, so code waiting for it stopped there. It now resolves as soon as the play is cut short. A browser test
  covers each case.
- **pulsoicon-react: no `useLayoutEffect` warning when rendering on the server with React 18.**
- **No stray dot while a stroke draws on.** In every web package, a stroke that draws itself on (`draw`, `drawBack`,
  `drawOut`, `redraw`) showed a dot at its far end until the line got there: the dash pattern repeated exactly at the
  end of the path, and the next dash appeared as its round cap. The gap after the dash is now as long as the path.
- **Check marks draw the way a hand writes them.** A check now starts at the end of its short arm, goes down through
  the corner and finishes at the top of its long arm. 12 icons drew it backwards, from the top of the long arm:
  `check`, `check-check`, `check-line`, `circle-check`, `square-check`, `badge-check`, `cloud-check`, `spell-check`,
  `circle-dashed-check`, `message-circle-check`, `message-circle-dashed-check` and the solid drawing of
  `rosette-discount-check-off`.
  - `check-line` draws its check as one stroke; it was two strokes that started apart and met at the corner.
  - A unit test finds every check mark in both drawings and checks this rule, so new icons follow it too.

## 6.3.0

### Fixed

- **Arrows move the way they point.** Every arrow now draws from its tail to its head, and a part that slides, shoots
  or turns goes in the direction the arrow points; 42 icons changed:
  - Shafts drawn with `redraw` (which erased from one end and redrew from the other) or drawn from the head backwards now
    draw from the tail: `corner-*` (8), `forward`, `reply`, `key-return`, `iteration-cw`, `iteration-ccw`, `list-end`,
    `list-start`, `arrow-capsule`, `undo-2`, `redo-2`, `receipt-refund`, `undo-circle`, `arrow-forward`,
    `gender-bigender`, `picture-in-picture-off`.
  - A head drawn on its own starts once its shaft has mostly arrived: `list-end`, `list-start`, `gender-androgyne`,
    `gender-bigender`, `gender-genderfluid`, `git-pull-request-arrow`, `git-pull-request-create-arrow`,
    `picture-in-picture-off`.
  - Circular arrows turn their own way: `calendar-sync`, `cloud-sync`, `folder-sync` and `placeholder` turn
    counter-clockwise; `timer-reset` and `history-off` clockwise; `refresh-off` counter-clockwise. `history-off` and
    `refresh-off` drop their borrowed solid drawing, whose arrows pointed the other way: solid now draws their own strokes.
  - Heads and shafts that slid against their arrow now slide with it: `arrows-random`, `clipboard-paste`,
    `picture-in-picture`, `git-compare-arrows`, `iteration-cw`, `iteration-ccw`, `rotate-360`, `summary`,
    `switch-camera`, `view-360-arrow`.
  - A unit test finds every arrow (a head plus a shaft leading into its tip) in both drawings and checks these rules, so
    new icons follow them too.

### Changed

- **Angular: built by the Angular CLI library builder (`@angular/build:library`).** ng-packagr is deprecated; the
  published `dist/` keeps the same layout, entry points (`pulsoicon-angular`, `/all`, `/names`) and partial-Ivy code.
- **Works with Motion 15.** `pulsoicon-core` renders and plays icons the way Motion 15 does in React, so Vue, Svelte,
  Solid, Preact and Astro stay identical to React: the resting inline style writes `transform` last, and a drawn stroke's
  dash gap is `1 − pathLength` (`stroke-dashoffset` only when the motion has an offset).

## 6.2.1

### Fixed

- **React: no error when an icon has already left the page.** Hovering or focusing a button plays its icon; if the
  icon was swapped out or unmounted before the button lost focus, the late "back to rest" call made Motion throw
  `controls.start() should only be called after a component has mounted`. The icon now ignores play / rest calls
  after it unmounts. Nothing changes while it is on the page: the guard turns on at the same moment as Motion's own
  controls, so plays started from a parent's layout effect still run.

## 6.2.0

### Added

- **Four more web packages**, drawing the same 9955 icons with the same motion and props as React:
  - `pulsoicon-solid` (Solid 1.8+): reactive props, `ref` handle, server rendering.
  - `pulsoicon-preact` (Preact 10.11+ and 11): `ref` handle, no React aliasing needed.
  - `pulsoicon-angular` (Angular 19+): a standalone `<pulso-icon [icon]="Bell">` component and an `svg[pulsoIcon]`
    directive sharing one engine; each icon is a data object you import, so bundles keep only the icons used. Built
    with ng-packagr (Angular Package Format, partial Ivy), safe under SSR, with a `label` input for standalone icons.
  - `pulsoicon-astro` (Astro 5+): server-rendered `.astro` components; each icon on the page adds one small script
    for its motion, and `getIconHandle()` from `pulsoicon-astro/client` plays it from code.
- A gallery for each of them (`npm run preview:solid`, `preview:preact`, `preview:angular`, `preview:astro`), and Solid
  and Preact in the browser parity test.

## 6.1.0

### Fixed

- **Swift: icons drawn with SVG paths were blank.** `SVGPath(string:)` flips the y axis by default, so every `<path>`
  was drawn above the canvas and only circles, rects and lines showed. Paths now parse with SVG's own y axis (down).
  A macOS render test draws a path-only icon so this cannot come back unnoticed.

## 6.0.2

### Fixed

- **pulsoicon-vue: `play` did nothing.** Changing `play` rebuilt the icon's player and stopped the motion it had just
  started. The icon now plays when `play` turns `true`, as in React and Svelte.
- The browser parity test also plays icons through the `play` prop, and its number comparison no longer reads the dots
  of `www.w3.org` as numbers.

## 6.0.1

### Breaking

- **The React package is now `pulsoicon-react`** (it was `pulsoicon` until 5.2.1), next to `pulsoicon-vue` and
  `pulsoicon-svelte`. Only the package name changes: replace `"pulsoicon"` with `"pulsoicon-react"` in your imports.

### Added

- **Every platform from one repository**, all drawing the same 9955 icons with the same motion and the React props:
  - `pulsoicon-vue` (Vue 3.5+) and `pulsoicon-svelte` (Svelte 5): the same `<svg>` as React, played with Motion's `animate()`.
  - `com.citypulso:pulsoicon-compose` (Android, Jetpack Compose) and the `PulsoIcon` Swift package (SwiftUI), with solid
    icons, every recipe and the icons' own transforms and dashes.
  - `pulsoicon-core`: the icon data, recipes and solid drawings the packages share.
- **`<package>/names`**: every icon key without loading any icon, for pickers that load icons on demand.
- Preview: one gallery per framework (`npm run preview:react`, `preview:vue`, `preview:svelte`).

### Changed

- The repository is an npm workspace: icons live in `packages/core/src/icons/<name>.ts` (`icon(...)` instead of
  `createIcon(...)`), aliases in `packages/core/src/aliases.ts`. The React package renders exactly as 5.2.1 did.
- One version for every package, set in the root `package.json`; CI publishes npm and Maven Central and tags the Swift
  release when it changes.

## 5.0.0

### Added

- **`solid`**: every icon can be drawn filled. **1712 icons** have a filled drawing taken from the
  [Tabler](https://tabler.io/icons) filled set (3.50, MIT) or the [Phosphor](https://phosphoricons.com) fill weight (MIT).
  The others fill their closed shapes and cut their inner lines out of the fill. On filled shapes, motions that draw a
  stroke on pop in instead.
- **`autoAnimated`** (default `true`): `false` turns off the built-in hover / focus trigger, so only your code plays the icon.
- **`play`**: plays the motion when it turns `true` and returns to rest when it turns `false`, with or without `autoAnimated`.
- Types `BaseIconProps`, `AnimationProps` and `DistributiveOmit`.
- Preview: a Solid toggle.

### Breaking

- **`animated={false}` now keeps the icon completely still**: `startAnimation()` and `play` do nothing. To play an icon
  only from code, use `autoAnimated={false}` instead.
- `IconProps` is now a type rather than an interface, so `<Bell animated={false} play />` is a type error. Replace
  `interface MyProps extends IconProps` with `type MyProps = IconProps & { … }`, and `Omit<IconProps, …>` with
  `DistributiveOmit<IconProps, …>`.

## 4.0.0

**9955 icons** (+3624).

### Added

- **491 icons from [Iconoir](https://iconoir.com)** (7.12, MIT). Their shapes were converted to our format, and each was given
  its own motion.
- **Lowercase letters a–z** (`letter-a-lowercase` … `letter-z-lowercase`, also `LowercaseA` …), drawn in the same
  stroke style as the uppercase set; the strokes write themselves in.
- **290 icons drawn after [Phosphor](https://phosphoricons.com)** (MIT) and **216 icons drawn from scratch** for concepts
  other sets have but we lacked: messages, files, finance, media, weather, people and more.
- **2601 brand logos**, for **3042** in total. Most are single-weight line drawings made after the logos collected by
  [Simple Icons](https://simpleicons.org), each with its own motion. They are exported only with the `Brand` prefix
  (`BrandNetflix`), because many brand names are ordinary words.
- **About 1300 aliases**: other sets' names for icons we already had (`MailOpened` is `MailOpen`, `CurrencyYen` is
  `JapaneseYen`, `ChatCircle` is `MessageCircle`, …).
- Preview: versions are grouped by major (1.x, 2.x, 3.x).

### Notes

- Brand logos that could only be drawn as a single letter at 24px were left out; a lone "Q" or "B" doesn't identify
  a brand.
- Logos whose owners license them under terms other than CC0 are listed in [LICENSE](./LICENSE) with their license
  and source.

## 3.1.0

**6331 icons** (+3).

### Added

- `brand-citypulso` (`BrandCitypulso`, also `CityPulso`), the logo of CityPulso, the company behind PulsoIcon. The C draws in,
  the city bars rise and the P presses.
- `brand-cineplex` (`BrandCineplex`, also `Cineplex`): the Cineplex rings; the two open rings draw in and the centre pops.
- `brand-uber-text` (`BrandUberText`, also `UberText`), the Uber wordmark; the letters write themselves in. `brand-uber` stays the app symbol.
- Preview: the CityPulso mark next to the PulsoIcon title, with the logo's orange bars.
- Preview: a version filter, a version tag on every card added after 1.0.0, and this changelog, readable in the preview.

### Fixed

- **Arrow shafts draw in the direction the arrow points.** `draw` traces a stroke from where its path starts, and some
  shafts started at the arrowhead, so they drew backwards (e.g. `arrows-split` drew right to left). Two new recipes:
  - `drawBack`: draws a stroke from its end back to its start.
  - `drawOut`: grows a stroke from its middle towards both ends, for a shaft with a head at each end (`arrows-up-left`,
    `dimensions`).

  32 icons use them now, among them the `arrows-split*`, `arrow-bear-*`, `arrow-curve-*`, `arrow-elbow-*`,
  `arrow-ramp-*` and `arrow-roundabout-*` families, `trending-up`/`-down`, `merge` and the `git-pull-request-*` arrows.

## 3.0.0

**6328 icons** (+3769): Tabler Icons joins the set.

### Added

- **3505 icons from [Tabler Icons](https://tabler.io/icons)** (3.50, outline set). Every one has its own motion written
  for this set, like every other icon:
  - new concepts (alien, christmas-tree, prison, jetski, cash-register, scuba-mask, more currencies, …)
  - badge variants (`mail-dollar`, `monitor-cog`, `watch-heart`, …), where the same badge moves the same way in every family
  - `-off` variants, where the slash draws in
  - numbered alternates (`message-2`, `map-pin-2`, …)
  - letter, number, arrow and math families
- **264 brand logos from Tabler**, for **438 brand logos** in total.
- **711 Tabler names as aliases**, so code written for Tabler finds its icons without the `Icon` prefix:
  `IconHome` → `Home` (= `House`), `IconPhoto` → `Photo` (= `Image`), `IconMoodSad` → `MoodSad`.
  - Tabler icons that already existed under a Lucide name (350) were not added twice; the Tabler name points to the existing icon.
  - Tabler families follow Lucide's naming: `home-*` → `house-*`, `photo-*` → `image-*`, `world-*` → `globe-*`,
    `device-mobile-*` → `smartphone-*`, `mood-*` → `face-*`. The Tabler names stay available as aliases (`HomeDollar` is `HouseDollar`).
- Preview: Tabler's categories feed the category filter.

### Fixed

- **Shapes rotate and scale about their own pivot again.** Motion was replacing each shape's `transform-origin` with
  `50% 50%`, so every motion pivoted on the icon centre: the bell swung from its middle instead of its top, and gears
  orbited the icon instead of turning in place. Pivots are now passed as `originX` / `originY`. Motions look different
  (correct) after upgrading. A test now guards the pivot.

### Notes

- Each icon file adapted from Tabler starts with an `Adapted from Tabler Icons` comment; the MIT notice is in [LICENSE](./LICENSE).
- The npm package is 1.1 MB packed. Every icon is still its own module, so bundles only grow by the icons you import.

## 2.0.0

**2559 icons** (+473): the gaps compared with the other animated icon sets are filled in.

### Added

- **Lucide 1.68**:
  - `diagram-flow-horizontal`, `diagram-flow-vertical`, `globe-ban`, `globe-plus` and `mango`;
  - the 1.68 names for renamed icons (`CircleExclamationPoint`, `TriangleExclamationPoint`, `MailAlert`, …);
  - the deprecated `rail-symbol`.
- **346 icons drawn for this set**, covering what Animated Icons, AnimateIcons, LivelyIcons, ExodeUI and Lucide Animated
  had and PulsoIcon lacked:
  - commerce variants (shopping bag, cart, basket, store and wallet with plus, minus, check and x)
  - fingerprint, priority, upvote/downvote, clap
  - animals and nature, food and kitchen, clothing
  - sports, medical and accessibility
  - tools and home
  - gestures and emoji faces
  - gaming and charts
  - file-format badges, 3D/CAD, easing curves, borders and corners
- **121 brand logos**, for 174 in total: TikTok, Reddit, Claude, DeepSeek, Perplexity, Mistral, the Google, Apple,
  Microsoft and Adobe apps, VS Code, Vue, Svelte, Tailwind and more.
- About 160 aliases for common alternative names (`VolumeUp`, `Barbecue`, `FileDollar`, `Arc3D`, …).
- Preview:
  - A–Z letter pages, with previous/next buttons at the bottom;
  - a category filter with counts per category;
  - search across all letters.

### Changed

- 25 of the new icons were redrawn after review. Six of them use shapes adapted from Hugeicons and Iconoir (MIT, listed in LICENSE).
- `brand-microsoft-admin`: the gear makes a full turn and the squares stay still. Because of the pivot bug fixed in 3.0.0,
  the gear only turns in place from 3.0.0 on.

### Fixed

- A shape with an SVG `transform` attribute keeps it while animating (the runtime wraps it in a group).

## 1.0.3

- README: animated preview GIF.

## 1.0.2

- `.gitignore`: ignore `.backup`.

## 1.0.1

- Version bump only.

## 1.0.0

**2086 icons**, the first release.

- All 2015 Lucide icons (Lucide 1.66), 18 icons drawn for this set and 53 brand logos. Every icon has its own motion.
- Drop-in replacement for `lucide-react`: same component names, aliases and props.
- Plays on hover or focus of the closest button, link, label, tab or menu item, or any element marked `data-icon-trigger`.
- `startAnimation()` / `stopAnimation()` through a ref.
- Respects `prefers-reduced-motion`.
- 32 named motion recipes (`draw`, `ring`, `spin`, `swing`, …) exported as `RECIPES`.
- `pulsoicon/all` for icon pickers, and one module per icon (`pulsoicon/icons/<name>`).
