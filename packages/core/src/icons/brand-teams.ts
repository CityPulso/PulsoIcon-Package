import { icon } from "../icon.js";

export const BrandTeams = icon("BrandTeams", "brand-teams", {
  nodes: [
    ["rect", { x: "2", y: "7", width: "12", height: "12", rx: "2" }, { r: "press", a: 0.04, o: [8, 13] }],
    ["path", { d: "M5 10.5h6M8 10.5v5" }, { r: "pop", d: 0.05, o: [8, 13] }],
    ["circle", { cx: "18.5", cy: "6", r: "2" }, { r: "rise", d: 0.12, a: 2, o: [18.5, 6] }],
    ["path", { d: "M14 10h6.5a1.5 1.5 0 0 1 1.5 1.5V15a3.5 3.5 0 0 1-6.5 1.8" }, { r: "rise", d: 0.12, a: 2, o: [18, 13] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3 8L13 8L13 18L3 18Z" }, { r: "press", a: 0.04, o: [8, 13] }],
    [
      "path",
      { d: "M15 11L20.63 11L21 11.38L21 15.13L20.88 15.25L20.88 15.75L20.5 16.5L20 17L19.25 17.38L18.63 17.38L18.5 17.5L17.75 17.38L17 17L16 15.88L15.75 15.75L15 15.88Z" },
      { r: "rise", d: 0.12, a: 2, o: [18, 13] },
    ],
    ["rect", { x: "2", y: "7", width: "12", height: "12", rx: "2", fill: "none" }, { r: "press", a: 0.04, o: [8, 13] }],
    ["path", { d: "M14 10L14 17" }, { r: "press", a: 0.04, o: [8, 13] }, "cut"],
    ["path", { d: "M5 10.5h6M8 10.5v5" }, { r: "pop", d: 0.05, o: [8, 13] }, "cut"],
    ["circle", { cx: "18.5", cy: "6", r: "2", fill: "none" }, { r: "rise", d: 0.12, a: 2, o: [18.5, 6] }],
    ["path", { d: "M14 10h6.5a1.5 1.5 0 0 1 1.5 1.5V15a3.5 3.5 0 0 1-6.5 1.8", fill: "none" }, { r: "rise", d: 0.12, a: 2, o: [18, 13] }],
    ["path", { d: "M18.25 10L18.75 10" }, { r: "rise", d: 0.12, a: 2, o: [18, 13] }, "cut"],
  ],
});
