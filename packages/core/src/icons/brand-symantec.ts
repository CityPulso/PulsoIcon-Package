import { icon } from "../icon.js";

// Drawn after Simple Icons "symantec" (CC0-1.0). Symantec is a trademark of its owner.
export const BrandSymantec = icon("BrandSymantec", "brand-symantec", {
  nodes: [
    ["path", { d: "M19.5 9.5a9 9 0 1 1-4.5-5.4" }, { r: "press", a: 0.04, o: [11, 13] }],
    ["path", { d: "m7 12.5 3.5 4L17 7" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19.5 4.5h.01M21.5 2.5h.01" }, { r: "twinkle", d: 0.3, o: [20.5, 3.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9.13 4.38L11.63 4.63L11.75 4.75L12.5 4.75L12.63 4.88L13.5 4.88L13.63 5L14.38 5L14.5 5.13L15.25 5.13L15.5 5L16.38 6.13L10.38 14.88L8.75 12.88L7.5 11.63L6.75 11.5L6.13 12L6 12.25L6.13 13L8.75 16.13L10.25 17.5L11 17.38L11.63 16.75L11.75 16.38L13.25 14.38L13.38 14L15.13 11.63L15.25 11.25L16.25 10L16.63 9.25L17.38 8.38L17.5 8L17.75 7.75L18.75 8.88L18.5 9.25L18.5 10.5L18.38 10.63L18.25 15.13L14.63 19.13L13.88 19.13L13 19.38L12.25 19.38L12.13 19.5L9.25 19.88L8.25 19.13L4.88 17.25L4.5 16.5L4.13 15.13L3 12.38L3 12L3.63 10.5L4.5 7.63L4.88 7L5.88 6.5L6.25 6.13L8.5 4.88Z",
      },
      { r: "press", a: 0.04, o: [11, 13] },
    ],
    ["path", { d: "M19.5 9.5a9 9 0 1 1-4.5-5.4", fill: "none" }, { r: "press", a: 0.04, o: [11, 13] }],
    ["path", { d: "m7 12.5 3.5 4L17 7" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M19.5 4.5h.01M21.5 2.5h.01", fill: "none" }, { r: "twinkle", d: 0.3, o: [20.5, 3.5] }],
  ],
});
