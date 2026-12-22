import { icon } from "../icon.js";

// Drawn after Simple Icons "staffbase" (CC0-1.0). Staffbase is a trademark of its owner.
export const BrandStaffbase = icon("BrandStaffbase", "brand-staffbase", {
  nodes: [
    ["path", { d: "M20.5 9A9 9 0 1 1 15.5 3.7" }, { r: "wobble", a: 6, o: [12, 12] }],
    ["path", { d: "M15.5 3.7 21 3l-.5 6" }, { r: "wobble", a: 6, o: [12, 12] }],
    ["path", { d: "M8 14a4.5 4.5 0 0 0 8 0" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M19.75 4.13L19.88 4.13L19.88 5L19.75 5.13L19.63 7.88L19.5 8L19.5 14.63L16.13 18.75L14 19.13L12.88 19.5L11.13 19.75L11 19.88L7.25 18L7 17.75L6.25 17.5L4.13 12.63L4.63 10.5L5 9.63L5.25 8.25L5.63 7.38L9.88 4.38L15.75 4.75L15.88 4.63L17.75 4.5L17.88 4.38L19.63 4.25Z",
      },
      { r: "wobble", a: 6, o: [12, 12] },
    ],
    ["path", { d: "M20.5 9A9 9 0 1 1 15.5 3.7", fill: "none" }, { r: "wobble", a: 6, o: [12, 12] }],
    ["path", { d: "M15.5 3.7 21 3l-.5 6", fill: "none" }, { r: "wobble", a: 6, o: [12, 12] }],
    ["path", { d: "M8 14a4.5 4.5 0 0 0 8 0" }, { r: "draw", d: 0.15 }, "cut"],
  ],
});
