import { icon } from "../icon.js";

// Adapted from Tabler Icons "tags-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TagsOff = icon("TagsOff", "tags-off", {
  nodes: [
    ["path", { d: "M16.296 12.296l-5.71 -5.71" }, { r: "swing", d: 0.1, a: 5, o: [12, 6] }],
    ["path", { d: "M6 6h-1a2 2 0 0 0 -2 2v4.172a2 2 0 0 0 .586 1.414l5.71 5.71a2.41 2.41 0 0 0 3.408 0l3.278 -3.278" }, { r: "swing", a: 6, o: [5, 7] }],
    ["path", { d: "M18 19l.496 -.496" }, { r: "swing", d: 0.1, a: 5, o: [12, 6] }],
    ["path", { d: "M20.384 16.367a4.822 4.822 0 0 0 -.792 -5.775l-4.592 -4.592" }, { r: "swing", d: 0.1, a: 5, o: [12, 6] }],
    ["path", { d: "M7 10h-.01" }, { r: "swing", a: 6, o: [5, 7] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.88 7L5.63 7L14.63 16L11.63 18.88L10.75 19L10 18.63L4.25 12.88L4 12.38L4 7.88L4.13 7.5L4.5 7.13Z" }, { r: "swing", a: 6, o: [5, 7] }],
    ["path", { d: "M16.296 12.296l-5.71 -5.71", fill: "none" }, { r: "swing", d: 0.1, a: 5, o: [12, 6] }],
    ["path", { d: "M6 6h-1a2 2 0 0 0 -2 2v4.172a2 2 0 0 0 .586 1.414l5.71 5.71a2.41 2.41 0 0 0 3.408 0l3.278 -3.278", fill: "none" }, { r: "swing", a: 6, o: [5, 7] }],
    ["path", { d: "M18 19l.496 -.496", fill: "none" }, { r: "swing", d: 0.1, a: 5, o: [12, 6] }],
    ["path", { d: "M20.384 16.367a4.822 4.822 0 0 0 -.792 -5.775l-4.592 -4.592", fill: "none" }, { r: "swing", d: 0.1, a: 5, o: [12, 6] }],
    ["path", { d: "M7 10h-.01" }, { r: "swing", a: 6, o: [5, 7] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
