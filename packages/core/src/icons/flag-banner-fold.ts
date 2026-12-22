import { icon } from "../icon.js";

// Drawn after Phosphor Icons "flag-banner-fold" (MIT, Copyright (c) 2023 Phosphor Icons).
export const FlagBannerFold = icon("FlagBannerFold", "flag-banner-fold", {
  nodes: [
    ["path", { d: "M13 21 21 3H10l-3 8h10.4" }, { r: "swing", a: 6, o: [13, 21] }],
    ["path", { d: "M8.1 8H3l3 4-3 4h8.5l-1-5" }, { r: "swing", d: 0.08, a: 8, o: [13, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10.75 4L19.5 4L18.88 5.13L18.88 5.38L16.75 10L8.5 10Z" }, { r: "swing", a: 6, o: [13, 21] }],
    ["path", { d: "M7 12L9.63 12L10.25 15L5 15L6.75 12.75Z" }, { r: "swing", d: 0.08, a: 8, o: [13, 21] }],
    ["path", { d: "M13 21 21 3H10l-3 8h10.4", fill: "none" }, { r: "swing", a: 6, o: [13, 21] }],
    ["path", { d: "M7.5 11L10.96 11" }, { r: "swing", a: 6, o: [13, 21] }, "cut"],
    ["path", { d: "M8.1 8H3l3 4-3 4h8.5l-1-5", fill: "none" }, { r: "swing", d: 0.08, a: 8, o: [13, 21] }],
  ],
});
