import { icon } from "../icon.js";

// Drawn after Simple Icons "first" (CC0-1.0). FIRST is a trademark of its owner.
export const BrandFirst = icon("BrandFirst", "brand-first", {
  nodes: [
    ["rect", { x: "2.5", y: "8.5", width: "7", height: "7", rx: "0.5" }, { r: "pop", d: 0.05, o: [6, 12] }],
    ["circle", { cx: "12", cy: "12", r: "3.5" }, { r: "roll", d: 0.15, a: 2, o: [12, 12] }],
    ["polygon", { points: "14.5 15.5 18 8.5 21.5 15.5" }, { r: "pop", d: 0.25, o: [18, 13] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3.5 9.5L8.25 9.5L7.75 10.38L7.63 11.38L7.5 11.5L7.63 13.13L7.75 13.25L7.75 13.63L8.25 14.5L3.5 14.5Z" }, { r: "pop", d: 0.05, o: [6, 12] }],
    [
      "path",
      {
        d: "M12 9.5L12.13 9.63L13 9.75L13.75 10.25L14.25 11L14.38 11.88L14.5 12L14.38 12.13L14.25 13L13.75 13.75L13 14.25L12.13 14.38L12 14.5L11.88 14.38L11 14.25L10.5 13.88L10.5 10.13L11 9.75L11.88 9.63Z",
      },
      { r: "roll", d: 0.15, a: 2, o: [12, 12] },
    ],
    [
      "path",
      { d: "M18 10.63L18 10.88L18.5 11.63L18.5 11.88L19 12.63L19 12.88L19.88 14.5L16.13 14.5L17 12.88L17 12.63L17.5 11.88L17.5 11.63L18 10.88Z" },
      { r: "pop", d: 0.25, o: [18, 13] },
    ],
    ["rect", { x: "2.5", y: "8.5", width: "7", height: "7", rx: "0.5", fill: "none" }, { r: "pop", d: 0.05, o: [6, 12] }],
    ["path", { d: "M9.5 9.25L9.5 14.75" }, { r: "pop", d: 0.05, o: [6, 12] }, "cut"],
    ["circle", { cx: "12", cy: "12", r: "3.5", fill: "none" }, { r: "roll", d: 0.15, a: 2, o: [12, 12] }],
    ["path", { d: "M15.5 12L15.23 13.34L14.47 14.47L14.1 14.73" }, { r: "roll", d: 0.15, a: 2, o: [12, 12] }, "cut"],
    ["path", { d: "M9.9 14.73L9.53 14.47L8.77 13.34L8.5 12L8.77 10.66L9.53 9.53L9.9 9.27" }, { r: "roll", d: 0.15, a: 2, o: [12, 12] }, "cut"],
    ["path", { d: "M15.37 11.33L15.5 12" }, { r: "roll", d: 0.15, a: 2, o: [12, 12] }, "cut"],
    ["polygon", { points: "14.5 15.5 18 8.5 21.5 15.5", fill: "none" }, { r: "pop", d: 0.25, o: [18, 13] }],
    ["path", { d: "M15.05 14.41L16.58 11.34" }, { r: "pop", d: 0.25, o: [18, 13] }, "cut"],
  ],
});
