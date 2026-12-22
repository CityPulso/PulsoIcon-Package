import { icon } from "../icon.js";

export const HatGlasses = icon("HatGlasses", "hat-glasses", {
  nodes: [
    ["path", { d: "M14 18a2 2 0 0 0-4 0" }, { r: "fade", d: 0.05, o: [12, 17] }],
    ["path", { d: "m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11" }, { r: "float", a: 2, o: [12, 7] }],
    ["path", { d: "M2 11h20" }, { r: "float", a: 2, o: [12, 7] }],
    ["circle", { cx: "17", cy: "18", r: "3" }, { r: "bounce", d: 0.05, y: -1, a: 1, o: [12, 18] }],
    ["circle", { cx: "7", cy: "18", r: "3" }, { r: "bounce", d: 0.05, y: -1, a: 1, o: [12, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M14.75 4L15.5 4.13L15.88 4.5L17.63 10L6.38 10L6.75 8.38L7 8L7.25 6.63L7.63 5.5L8 5.13L8.38 5L12.75 5Z" }, { r: "float", a: 2, o: [12, 7] }],
    [
      "path",
      { d: "M7 16L8.13 16.38L8.63 16.88L9 18L8.63 19.13L8.13 19.63L7 20L5.88 19.63L5.38 19.13L5 18L5.38 16.88L5.88 16.38Z" },
      { r: "bounce", d: 0.05, y: -1, a: 1, o: [12, 18] },
    ],
    [
      "path",
      { d: "M17 16L18.13 16.38L18.63 16.88L19 18L18.63 19.13L18.13 19.63L17 20L15.88 19.63L15.38 19.13L15 18L15.38 16.88L15.88 16.38Z" },
      { r: "bounce", d: 0.05, y: -1, a: 1, o: [12, 18] },
    ],
    ["path", { d: "M14 18a2 2 0 0 0-4 0", fill: "none" }, { r: "fade", d: 0.05, o: [12, 17] }],
    ["path", { d: "m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11", fill: "none" }, { r: "float", a: 2, o: [12, 7] }],
    ["path", { d: "M2 11h20", fill: "none" }, { r: "float", a: 2, o: [12, 7] }],
    ["circle", { cx: "17", cy: "18", r: "3", fill: "none" }, { r: "bounce", d: 0.05, y: -1, a: 1, o: [12, 18] }],
    ["circle", { cx: "7", cy: "18", r: "3", fill: "none" }, { r: "bounce", d: 0.05, y: -1, a: 1, o: [12, 18] }],
  ],
});
