import { icon } from "../icon.js";

// Drawn after Simple Icons "justeat" (CC0-1.0). Just Eat is a trademark of its owner.
export const BrandJustEat = icon("BrandJustEat", "brand-just-eat", {
  nodes: [
    ["path", { d: "M2.5 11L12 3l9.5 8 M5 9v12h14V9" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M8.5 10.5v3a1.5 1.5 0 0 0 3 0v-3 M10 14.5V19" }, { r: "wobble", o: [10, 19] }],
    ["path", { d: "M15 19v-8.5c1.5 1 2 3.5 1.5 5.5H15" }, { r: "wobble", o: [15, 19], d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 4.25L12.88 5.13L14.38 6.25L15.25 7.13L18 9.38L18 20L6 20L6 9.38L8.75 7.13L9.63 6.25L11.13 5.13Z" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M2.5 11L12 3l9.5 8 M5 9v12h14V9", fill: "none" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M5 9.75L5 10.25" }, { r: "press", a: 0.03, o: [12, 21] }, "cut"],
    ["path", { d: "M19 10.25L19 9.75" }, { r: "press", a: 0.03, o: [12, 21] }, "cut"],
    ["path", { d: "M8.5 10.5v3a1.5 1.5 0 0 0 3 0v-3 M10 14.5V19" }, { r: "wobble", o: [10, 19] }, "cut"],
    ["path", { d: "M15 19v-8.5c1.5 1 2 3.5 1.5 5.5H15" }, { r: "wobble", o: [15, 19], d: 0.1 }, "cut"],
  ],
});
