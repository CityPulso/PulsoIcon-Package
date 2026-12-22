import { icon } from "../icon.js";

export const GlobeLock = icon("GlobeLock", "globe-lock", {
  nodes: [
    ["path", { d: "M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13" }, { r: "spin", a: 30, o: [12, 12] }],
    ["path", { d: "M2 12h8.5" }, { r: "spin", a: 30, o: [12, 12] }],
    ["path", { d: "M20 6V4a2 2 0 1 0-4 0v2" }, { r: "lift", d: 0.1, o: [18, 4] }],
    ["rect", { width: "8", height: "5", x: "14", y: "6", rx: "1" }, { r: "shake", d: 0.2, a: 0.8, o: [18, 8.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18 3L18.75 3.38L19 4L19 5L17 5L17 4L17.13 3.63L17.38 3.25Z" }, { r: "lift", d: 0.1, o: [18, 4] }],
    [
      "path",
      { d: "M9 3.88L9.25 3.88L9.25 4.13L9 4.38L8 6.38L7.63 8L7.38 8.38L7.25 9.75L7.13 9.88L7.13 11L3.5 11L3.5 10.38L3.88 9.13L4 8L4.25 7.63L7.25 4.38L7.63 4.38Z" },
      { r: "spin", a: 30, o: [12, 12] },
    ],
    ["path", { d: "M15 7L21 7L21 10L15 10Z" }, { r: "shake", d: 0.2, a: 0.8, o: [18, 8.5] }],
    [
      "path",
      { d: "M3.25 13L7.13 13L7.25 15.13L7.63 16L7.75 16.88L8 17.63L9 19.63L9.25 19.88L9.38 20.38L9 20.38L8.38 20.13L4.75 17.25L3.88 14.63L3.5 14Z" },
      { r: "spin", a: 30, o: [12, 12] },
    ],
    ["path", { d: "M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13", fill: "none" }, { r: "spin", a: 30, o: [12, 12] }],
    ["path", { d: "M2 12h8.5" }, { r: "spin", a: 30, o: [12, 12] }, "line"],
    ["path", { d: "M20 6V4a2 2 0 1 0-4 0v2", fill: "none" }, { r: "lift", d: 0.1, o: [18, 4] }],
    ["rect", { width: "8", height: "5", x: "14", y: "6", rx: "1", fill: "none" }, { r: "shake", d: 0.2, a: 0.8, o: [18, 8.5] }],
    ["path", { d: "M16 6L20 6" }, { r: "shake", d: 0.2, a: 0.8, o: [18, 8.5] }, "cut"],
  ],
});
