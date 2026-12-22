import { icon } from "../icon.js";

// Adapted from Tabler Icons "music-cog" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MusicCog = icon("MusicCog", "music-cog", {
  nodes: [
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }],
    ["path", { d: "M9 17v-13h10v7.5" }],
    ["path", { d: "M9 8h10" }],
    ["path", { d: "M17.001 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M19.001 15.5v1.5" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M19.001 21v1.5" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M22.032 17.25l-1.299 .75" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M17.27 20l-1.3 .75" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M15.97 17.25l1.3 .75" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M20.733 20l1.3 .75" }, { r: "spin", a: 180, o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 5L18 5L18 7L10 7Z" }],
    ["path", { d: "M6 15L7.13 15.38L7.63 15.88L8 17L7.63 18.13L7.13 18.63L6 19L4.88 18.63L4.38 18.13L4 17L4.38 15.88L4.88 15.38Z" }],
    ["path", { d: "M19 18L19.63 18.25L20 19L19.75 19.63L19 20L18.38 19.75L18 19L18.25 18.38Z" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0", fill: "none" }],
    ["path", { d: "M8.51 15.46L8.12 14.88" }, undefined, "cut"],
    ["path", { d: "M9 17v-13h10v7.5", fill: "none" }],
    ["path", { d: "M9 8h10", fill: "none" }],
    ["path", { d: "M17.001 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M19.001 15.5v1.5", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M19.001 21v1.5", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M22.032 17.25l-1.299 .75", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M17.27 20l-1.3 .75", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M15.97 17.25l1.3 .75", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M20.733 20l1.3 .75", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
  ],
});
