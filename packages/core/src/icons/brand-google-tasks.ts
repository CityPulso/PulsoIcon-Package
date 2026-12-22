import { icon } from "../icon.js";

// Drawn after Simple Icons "googletasks" (CC0-1.0). Google Tasks is a trademark of its owner.

export const BrandGoogleTasks = icon("BrandGoogleTasks", "brand-google-tasks", {
  nodes: [
    ["path", { d: "M19.37 6.84A9 9 0 1 1 13.56 3.14" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M8 11.5l3.5 3.5L20.5 6" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M14.13 3.88L14.38 3.88L15.75 4.88L18.5 6.5L18.38 6.75L11.5 13.63L8.25 10.5L7.75 10.5L7.13 11L7 11.25L7.13 12L11.25 16L12 15.88L18.88 9L19.38 10.5L19.88 12.75L18.75 15L18.75 15.25L18.25 16.13L17.75 17.5L13 19.88L11.63 19.5L11.13 19.5L9.5 19L7.88 18.75L7.63 18.63L4.5 14.5L4.63 9.13L8.13 5.13L9 5L9.13 4.88L9.75 4.88L9.88 4.75L10.5 4.75L10.63 4.63L11.25 4.63L11.38 4.5L12 4.5L12.13 4.38L12.75 4.38L12.88 4.25L13.5 4.25Z",
      },
      { r: "press", a: 0.05, o: [12, 12] },
    ],
    ["path", { d: "M19.37 6.84A9 9 0 1 1 13.56 3.14", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M8 11.5l3.5 3.5L20.5 6" }, { r: "draw", d: 0.1 }, "cut"],
  ],
});
