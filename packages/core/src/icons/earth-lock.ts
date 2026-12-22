import { icon } from "../icon.js";

export const EarthLock = icon("EarthLock", "earth-lock", {
  nodes: [
    ["path", { d: "M7 3.34V5a3 3 0 0 0 3 3" }, { r: "spin", a: 45, o: [10, 12] }],
    ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" }, { r: "spin", a: 45, o: [10, 12] }],
    ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54" }, { r: "fade", o: [18.27, 18.27] }],
    ["path", { d: "M12 2a10 10 0 1 0 9.54 13" }, { r: "spin", a: 45, o: [10, 12] }],
    ["path", { d: "M20 6V4a2 2 0 1 0-4 0v2" }, { r: "lift", d: 0.1, o: [18, 4] }],
    ["rect", { width: "8", height: "5", x: "14", y: "6", rx: "1" }, { r: "shake", d: 0.2, a: 0.8, o: [18, 8.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18 3L18.75 3.38L19 4L19 5L17 5L17 4L17.13 3.63L17.38 3.25Z" }, { r: "lift", d: 0.1, o: [18, 4] }],
    ["path", { d: "M15 7L21 7L21 10L15 10Z" }, { r: "shake", d: 0.2, a: 0.8, o: [18, 8.5] }],
    [
      "path",
      {
        d: "M3.25 12L5.13 12L5.5 12.13L5.88 12.5L6 12.88L6 14.63L6.63 15.88L7.5 16.63L8.38 17L9.5 17.13L9.88 17.5L10 17.88L10 20.38L8.5 20.25L4.75 17.25L3.88 14.63L3.5 14L3.13 12.88Z",
      },
      { r: "spin", a: 45, o: [10, 12] },
    ],
    ["path", { d: "M16.88 16L19.63 16L19.63 16.13L17.75 18.88L17.5 18.88L16 19.63L16 16.88L16.13 16.5L16.5 16.13Z" }, { r: "fade", o: [18.27, 18.27] }],
    ["path", { d: "M7 3.34V5a3 3 0 0 0 3 3", fill: "none" }, { r: "spin", a: 45, o: [10, 12] }],
    ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05", fill: "none" }, { r: "spin", a: 45, o: [10, 12] }],
    ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", fill: "none" }, { r: "fade", o: [18.27, 18.27] }],
    ["path", { d: "M12 2a10 10 0 1 0 9.54 13", fill: "none" }, { r: "spin", a: 45, o: [10, 12] }],
    ["path", { d: "M20 6V4a2 2 0 1 0-4 0v2", fill: "none" }, { r: "lift", d: 0.1, o: [18, 4] }],
    ["rect", { width: "8", height: "5", x: "14", y: "6", rx: "1", fill: "none" }, { r: "shake", d: 0.2, a: 0.8, o: [18, 8.5] }],
    ["path", { d: "M16 6L20 6" }, { r: "shake", d: 0.2, a: 0.8, o: [18, 8.5] }, "cut"],
  ],
});
