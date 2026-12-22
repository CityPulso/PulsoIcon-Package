import { icon } from "../icon.js";

// Drawn after Simple Icons "mamp" (CC0-1.0). MAMP is a trademark of its owner.
export const BrandMamp = icon("BrandMamp", "brand-mamp", {
  nodes: [
    ["path", { d: "M4 20V11a8 8 0 0 1 16 0v9h-3.5v-3.5" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M4 20h3.5v-3.5" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M9 9h.01M15 9h.01" }, { r: "blink", o: [12, 9] }],
    ["path", { d: "M12 11v7a2 2 0 0 0 2 2" }, { r: "swing", d: 0.1, a: 12, o: [12, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4L12.13 4.13L12.63 4.13L14 4.5L14.63 4.5L15.75 5.38L16.88 6L18.5 8.38L18.5 9L18.63 9.13L18.63 9.63L19 11L19 19L17.5 19L17.5 16.25L16.75 15.5L16 15.63L15.63 16L15.5 16.63L13 17.38L13 10.75L12.25 10L11.5 10.13L11 10.75L11 17.88L8.5 18.63L8.5 16.25L8 15.63L7.25 15.5L6.5 16.25L6.5 19L5 19L5 11L5.13 10.88L5.13 10.38L5.5 9L5.5 8.38L7.13 6L8.25 5.38L9.38 4.5L10 4.5L10.13 4.38L10.63 4.38Z",
      },
      { r: "press", a: 0.04, o: [12, 20] },
    ],
    ["path", { d: "M4 20V11a8 8 0 0 1 16 0v9h-3.5v-3.5", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M4 20h3.5v-3.5", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M9 9h.01M15 9h.01" }, { r: "blink", o: [12, 9] }, "cut"],
    ["path", { d: "M12 11v7a2 2 0 0 0 2 2", fill: "none" }, { r: "swing", d: 0.1, a: 12, o: [12, 11] }],
    ["path", { d: "M12 11L12 16.75" }, { r: "swing", d: 0.1, a: 12, o: [12, 11] }, "cut"],
  ],
});
