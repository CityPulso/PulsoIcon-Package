import { icon } from "../icon.js";

// Drawn after Simple Icons "suitest" (CC0-1.0). Suitest is a trademark of its owner.
export const BrandSuitest = icon("BrandSuitest", "brand-suitest", {
  nodes: [
    ["circle", { cx: "12", cy: "12", r: "4.5" }, { r: "wobble", a: 10, o: [12, 12] }],
    ["path", { d: "M13 11h.01" }, { r: "blink", d: 0.2, o: [13, 11] }],
    ["path", { d: "M8.8 15.2L3.5 17l3.5 3.5 1.8-5.3" }, { r: "wobble", a: 10, o: [12, 12] }],
    ["path", { d: "M15.2 8.8L20.5 7 17 3.5l-1.8 5.3" }, { r: "wobble", a: 10, o: [12, 12] }],
    ["path", { d: "M9 8L7 3.5" }, { r: "swing", d: 0.1, a: 12, o: [9, 8] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 8.5L12.13 8.63L13.25 8.75L14.13 9.25L14.75 9.88L15.13 10.5L15.38 11.88L15.5 12L15.38 12.13L15.25 13.25L14.75 14.13L14.13 14.75L13.5 15.13L12.13 15.38L12 15.5L11.88 15.38L10.75 15.25L9.88 14.75L9.25 14.13L8.88 13.5L8.63 12.13L8.5 12L8.63 11.88L8.75 10.75L9.25 9.88L9.88 9.25L10.5 8.88L11.88 8.63Z",
      },
      { r: "wobble", a: 10, o: [12, 12] },
    ],
    ["circle", { cx: "12", cy: "12", r: "4.5", fill: "none" }, { r: "wobble", a: 10, o: [12, 12] }],
    ["path", { d: "M9.18 15.43L8.82 15.18L8.57 14.82" }, { r: "wobble", a: 10, o: [12, 12] }, "cut"],
    ["path", { d: "M14.82 8.57L15.18 8.82L15.43 9.18" }, { r: "wobble", a: 10, o: [12, 12] }, "cut"],
    ["path", { d: "M13 11h.01" }, { r: "blink", d: 0.2, o: [13, 11] }, "cut"],
    ["path", { d: "M8.8 15.2L3.5 17l3.5 3.5 1.8-5.3" }, { r: "wobble", a: 10, o: [12, 12] }, "line"],
    ["path", { d: "M15.2 8.8L20.5 7 17 3.5l-1.8 5.3" }, { r: "wobble", a: 10, o: [12, 12] }, "line"],
    ["path", { d: "M9 8L7 3.5", fill: "none" }, { r: "swing", d: 0.1, a: 12, o: [9, 8] }],
  ],
});
