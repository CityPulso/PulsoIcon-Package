import { icon } from "../icon.js";

export const TruckElectric = icon("TruckElectric", "truck-electric", {
  nodes: [
    ["path", { d: "M14 19V7a2 2 0 0 0-2-2H9" }, { r: "slide", x: 1, a: 1, o: [11.995, 11] }],
    ["path", { d: "M15 19H9" }, { r: "slide", x: 1, a: 1, o: [11.995, 11] }],
    ["path", { d: "M19 19h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14" }, { r: "slide", x: 1, a: 1, o: [11.995, 11] }],
    ["path", { d: "M2 13v5a1 1 0 0 0 1 1h2" }, { r: "slide", x: 1, a: 1, o: [11.995, 11] }],
    ["path", { d: "M4 3 2.15 5.15a.495.495 0 0 0 .35.86h2.15a.47.47 0 0 1 .35.86L3 9.02" }, { r: "slide", x: 1, a: 1, o: [11.995, 11] }],
    ["circle", { cx: "17", cy: "19", r: "2" }, { r: "spin", a: 360, o: [17, 19] }],
    ["circle", { cx: "7", cy: "19", r: "2" }, { r: "spin", a: 360, o: [7, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M15 10L17.5 10L19.88 12.88L21 14.38L21 18L19.88 18L19.38 17.13L18.88 16.63L18 16.13L17.63 16.13L17.5 16L16 16.13L15 16.75Z" },
      { r: "slide", x: 1, a: 1, o: [11.995, 11] },
    ],
    ["path", { d: "M14 19V7a2 2 0 0 0-2-2H9", fill: "none" }, { r: "slide", x: 1, a: 1, o: [11.995, 11] }],
    ["path", { d: "M15 19H9", fill: "none" }, { r: "slide", x: 1, a: 1, o: [11.995, 11] }],
    ["path", { d: "M19 19h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14", fill: "none" }, { r: "slide", x: 1, a: 1, o: [11.995, 11] }],
    ["path", { d: "M2 13v5a1 1 0 0 0 1 1h2", fill: "none" }, { r: "slide", x: 1, a: 1, o: [11.995, 11] }],
    ["path", { d: "M4 3 2.15 5.15a.495.495 0 0 0 .35.86h2.15a.47.47 0 0 1 .35.86L3 9.02", fill: "none" }, { r: "slide", x: 1, a: 1, o: [11.995, 11] }],
    ["circle", { cx: "17", cy: "19", r: "2", fill: "none" }, { r: "spin", a: 360, o: [17, 19] }],
    ["circle", { cx: "7", cy: "19", r: "2", fill: "none" }, { r: "spin", a: 360, o: [7, 19] }],
  ],
});
