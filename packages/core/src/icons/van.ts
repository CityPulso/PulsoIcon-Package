import { icon } from "../icon.js";

export const Van = icon("Van", "van", {
  nodes: [
    ["path", { d: "M13 6v5a1 1 0 0 0 1 1h6.102a1 1 0 0 1 .712.298l.898.91a1 1 0 0 1 .288.702V17a1 1 0 0 1-1 1h-3" }, { r: "slide", x: 1, a: 1, o: [12, 12] }],
    ["path", { d: "M5 18H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h12c1.1 0 2.1.8 2.4 1.8l1.176 4.2" }, { r: "slide", x: 1, a: 1, o: [12, 12] }],
    ["path", { d: "M9 18h5" }, { r: "slide", x: 1, a: 1, o: [12, 12] }],
    ["circle", { cx: "16", cy: "18", r: "2" }, { r: "spin", a: 360, o: [16, 18] }],
    ["circle", { cx: "7", cy: "18", r: "2" }, { r: "spin", a: 360, o: [7, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M3.88 7L12 7L12 11.5L12.38 12.25L12.75 12.63L13.5 13L20.13 13L21 13.88L21 17L18.88 17L18.38 16.13L17.88 15.63L17 15.13L16.63 15.13L16.5 15L15.5 15L14.5 15.38L13.63 16.13L13.13 17L9.88 17L9.38 16.13L8.88 15.63L8 15.13L7.63 15.13L7.5 15L6 15.13L5.13 15.63L4.63 16.13L4.13 17L3 17L3 7.88L3.13 7.5L3.5 7.13Z",
      },
      { r: "slide", x: 1, a: 1, o: [12, 12] },
    ],
    ["path", { d: "M14 7L16.25 7L17 7.38L17.38 7.88L18.25 11L14 11Z" }, { r: "slide", x: 1, a: 1, o: [12, 12] }],
    ["path", { d: "M13 6v5a1 1 0 0 0 1 1h6.102a1 1 0 0 1 .712.298l.898.91a1 1 0 0 1 .288.702V17a1 1 0 0 1-1 1h-3", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 12] }],
    ["path", { d: "M13 6.5L13 11L13.08 11.38L13.29 11.71L13.62 11.92L14 12L19.37 12" }, { r: "slide", x: 1, a: 1, o: [12, 12] }, "cut"],
    ["path", { d: "M5 18H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h12c1.1 0 2.1.8 2.4 1.8l1.176 4.2", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 12] }],
    ["path", { d: "M9 18h5", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 12] }],
    ["circle", { cx: "16", cy: "18", r: "2", fill: "none" }, { r: "spin", a: 360, o: [16, 18] }],
    ["circle", { cx: "7", cy: "18", r: "2", fill: "none" }, { r: "spin", a: 360, o: [7, 18] }],
  ],
});
