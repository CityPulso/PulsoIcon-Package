import { icon } from "../icon.js";

// Drawn after Simple Icons "webawesome" (CC0-1.0). Web Awesome is a trademark of its owner.
export const BrandWebAwesome = icon("BrandWebAwesome", "brand-web-awesome", {
  nodes: [
    ["path", { d: "M5 10.5 8.5 14 12 8.5l3.5 5.5 3.5-3.5-1.5 8.5h-11z" }, { r: "press", a: 0.05, o: [12, 19] }],
    ["circle", { cx: "4", cy: "8.5", r: "1.5" }, { r: "pop", d: 0.1, o: [4, 8.5] }],
    ["circle", { cx: "12", cy: "5.5", r: "1.5" }, { r: "pop", d: 0.2, o: [12, 5.5] }],
    ["circle", { cx: "20", cy: "8.5", r: "1.5" }, { r: "pop", d: 0.3, o: [20, 8.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 10.38L13.88 13.25L14.38 14.25L15 14.88L15.25 15L16 14.88L17.38 13.63L16.63 18L7.38 18L7.13 16.38L7 16.25L7 15.63L6.88 15.5L6.88 14.88L6.63 14.13L6.63 13.5L8 14.88L8.25 15L9 14.88L9.63 14.25L10.13 13.25Z",
      },
      { r: "press", a: 0.05, o: [12, 19] },
    ],
    ["path", { d: "M5 10.5 8.5 14 12 8.5l3.5 5.5 3.5-3.5-1.5 8.5h-11z", fill: "none" }, { r: "press", a: 0.05, o: [12, 19] }],
    ["path", { d: "M8.5 14L8.76 13.59" }, { r: "press", a: 0.05, o: [12, 19] }, "cut"],
    ["path", { d: "M15.24 13.59L15.5 14" }, { r: "press", a: 0.05, o: [12, 19] }, "cut"],
    ["circle", { cx: "4", cy: "8.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.1, o: [4, 8.5] }],
    ["circle", { cx: "12", cy: "5.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.2, o: [12, 5.5] }],
    ["circle", { cx: "20", cy: "8.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.3, o: [20, 8.5] }],
  ],
});
