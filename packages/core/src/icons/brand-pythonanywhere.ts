import { icon } from "../icon.js";

// Drawn after Simple Icons "pythonanywhere" (CC0-1.0). PythonAnywhere is a trademark of its owner.
export const BrandPythonanywhere = icon("BrandPythonanywhere", "brand-pythonanywhere", {
  nodes: [
    ["path", { d: "M2.5 4h6.5L5.75 9.5z" }, { r: "pop", o: [5.75, 6] }],
    ["path", { d: "M2.5 12.5l6 3-6 3z" }, { r: "pop", d: 0.1, o: [4.5, 15.5] }],
    ["circle", { cx: "15", cy: "15", r: "4.5" }, { r: "wobble", d: 0.15, a: 8, o: [15, 15] }],
    ["path", { d: "M13.5 14.5h.01M16.5 14.5h.01" }, { r: "blink", d: 0.3, o: [15, 14.5] }],
    ["path", { d: "M18 11.5l2.5-3.5M20.5 8V4.5M20.5 8l1.5-1.5" }, { r: "draw", d: 0.25 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.25 5L7.25 5L7.25 5.13L5.75 7.5Z" }, { r: "pop", o: [5.75, 6] }],
    [
      "path",
      {
        d: "M15 11.5L15.13 11.63L16.25 11.75L17.13 12.25L17.75 12.88L18.13 13.5L18.38 14.88L18.5 15L18.38 15.13L18.25 16.25L17.75 17.13L17.13 17.75L16.5 18.13L15.13 18.38L15 18.5L14.88 18.38L13.75 18.25L12.88 17.75L12.25 17.13L11.88 16.5L11.63 15.13L11.5 15L11.63 14.88L11.75 13.75L12.25 12.88L12.88 12.25L13.5 11.88L14.88 11.63Z",
      },
      { r: "wobble", d: 0.15, a: 8, o: [15, 15] },
    ],
    ["path", { d: "M3.5 14.13L5.13 15L5.38 15L6.13 15.5L6.38 15.5L6.13 15.5L5.38 16L5.13 16L3.5 16.88Z" }, { r: "pop", d: 0.1, o: [4.5, 15.5] }],
    ["path", { d: "M2.5 4h6.5L5.75 9.5z", fill: "none" }, { r: "pop", o: [5.75, 6] }],
    ["path", { d: "M2.5 12.5l6 3-6 3z", fill: "none" }, { r: "pop", d: 0.1, o: [4.5, 15.5] }],
    ["circle", { cx: "15", cy: "15", r: "4.5", fill: "none" }, { r: "wobble", d: 0.15, a: 8, o: [15, 15] }],
    ["path", { d: "M13.5 14.5h.01M16.5 14.5h.01" }, { r: "blink", d: 0.3, o: [15, 14.5] }, "cut"],
    ["path", { d: "M18 11.5l2.5-3.5M20.5 8V4.5M20.5 8l1.5-1.5", fill: "none" }, { r: "draw", d: 0.25 }],
  ],
});
