import { icon } from "../icon.js";

export const CloudSync = icon("CloudSync", "cloud-sync", {
  nodes: [
    ["path", { d: "m17 18-1.535 1.605a5 5 0 0 1-8-1.5" }, { r: "spin", d: 0.05, a: -360, o: [12, 16] }],
    ["path", { d: "M17 22v-4h-4" }, { r: "spin", d: 0.05, a: -360, o: [12, 16] }],
    ["path", { d: "M20.996 15.251A4.5 4.5 0 0 0 17.495 8h-1.79a7 7 0 1 0-12.709 5.607" }, { r: "float", a: 1, o: [11.967, 9.128] }],
    ["path", { d: "M7 10v4h4" }, { r: "spin", d: 0.05, a: -360, o: [12, 16] }],
    ["path", { d: "m7 14 1.535-1.605a5 5 0 0 1 8 1.5" }, { r: "spin", d: 0.05, a: -360, o: [12, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8.5 4.13L9.5 4.13L9.63 4.25L10.13 4.25L10.25 4.38L11.63 4.63L13.13 5.75L13.63 6.25L13.88 6.88L6 6.88L4.88 7.25L4.25 7.88L3.88 9L3.88 13.13L3.13 10.88L3.13 9.63L3.25 9.5L3.25 8.38L4 6.88L4.25 6.63L4.5 6L6.63 4.5L7.13 4.5Z",
      },
      { r: "float", a: 1, o: [11.967, 9.128] },
    ],
    ["path", { d: "M20.996 15.251A4.5 4.5 0 0 0 17.495 8h-1.79a7 7 0 1 0-12.709 5.607", fill: "none" }, { r: "float", a: 1, o: [11.967, 9.128] }],
    ["path", { d: "m17 18-1.535 1.605a5 5 0 0 1-8-1.5", fill: "none" }, { r: "spin", d: 0.05, a: -360, o: [12, 16] }],
    ["path", { d: "M17 22v-4h-4", fill: "none" }, { r: "spin", d: 0.05, a: -360, o: [12, 16] }],
    ["path", { d: "M7 10v4h4", fill: "none" }, { r: "spin", d: 0.05, a: -360, o: [12, 16] }],
    ["path", { d: "m7 14 1.535-1.605a5 5 0 0 1 8 1.5", fill: "none" }, { r: "spin", d: 0.05, a: -360, o: [12, 16] }],
  ],
});
