import { icon } from "../icon.js";

// Drawn after Simple Icons "snort" (CC0-1.0). Snort is a trademark of its owner.
export const BrandSnort = icon("BrandSnort", "brand-snort", {
  nodes: [
    ["path", { d: "M14 7.5A6.5 6.5 0 1 0 13 18" }],
    ["ellipse", { cx: "16.5", cy: "13", rx: "3.5", ry: "4.5" }, { r: "wobble", a: 8, o: [14, 13] }],
    ["path", { d: "M15.5 12h.01" }, { r: "wobble", a: 8, o: [14, 13] }],
    ["path", { d: "M17.5 14h.01" }, { r: "wobble", a: 8, o: [14, 13] }],
    ["path", { d: "M6.5 7 5 3l4.5 2.5" }, { r: "swing", a: 12, o: [6.5, 6] }],
    ["path", { d: "M9.5 10.5h.01" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M16.5 9.5L17 9.75L17.38 9.75L18.25 10.5L18.25 10.75L18.75 11.5L18.88 12.75L19 12.88L18.75 14.5L18.38 15L18.25 15.5L17.38 16.25L17 16.25L16.5 16.5L16 16.25L15.63 16.25L14.75 15.5L14.75 15.25L14.25 14.5L14.13 13.25L14 13.13L14.25 11.5L14.63 11L14.75 10.5L15.63 9.75L16 9.75Z",
      },
      { r: "wobble", a: 8, o: [14, 13] },
    ],
    ["path", { d: "M14 7.5A6.5 6.5 0 1 0 13 18", fill: "none" }],
    ["ellipse", { cx: "16.5", cy: "13", rx: "3.5", ry: "4.5", fill: "none" }, { r: "wobble", a: 8, o: [14, 13] }],
    ["path", { d: "M15.5 12h.01" }, { r: "wobble", a: 8, o: [14, 13] }, "cut"],
    ["path", { d: "M17.5 14h.01" }, { r: "wobble", a: 8, o: [14, 13] }, "cut"],
    ["path", { d: "M6.5 7 5 3l4.5 2.5", fill: "none" }, { r: "swing", a: 12, o: [6.5, 6] }],
    ["path", { d: "M9.5 10.5h.01", fill: "none" }],
  ],
});
