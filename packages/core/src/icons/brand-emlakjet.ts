import { icon } from "../icon.js";

// Drawn after Simple Icons "emlakjet" (CC0-1.0). Emlakjet is a trademark of its owner.
export const BrandEmlakjet = icon("BrandEmlakjet", "brand-emlakjet", {
  nodes: [
    ["path", { d: "M9 20H4V9.5L12 3l8 6.5V20h-5" }, { r: "draw" }],
    ["path", { d: "M12 22c-1-1.5-3-3-3-5a3 3 0 0 1 6 0c0 2-2 3.5-3 5z" }, { r: "bounce", d: 0.15, y: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4.25L13.38 5.5L14 5.88L19 10L19 19L15.5 19L16 17.75L16 16.5L15.88 16.38L15.75 15.5L15.25 14.63L14.38 13.75L13.5 13.25L12.63 13.13L12.5 13L11.5 13L11.38 13.13L10.5 13.25L9.63 13.75L8.75 14.63L8.25 15.5L8.13 16.38L8 16.5L8 17.75L8.5 19L5 19L5 10L8.75 6.88L10.63 5.5Z",
      },
      { r: "draw" },
    ],
    [
      "path",
      { d: "M12 15L13.13 15.38L13.63 15.88L14 17L13.88 17.75L13.38 18.75L12 20.38L10.63 18.75L10 17.25L10.13 16.38L10.38 15.88L10.88 15.38Z" },
      { r: "bounce", d: 0.15, y: -1, a: 1.5 },
    ],
    ["path", { d: "M9 20H4V9.5L12 3l8 6.5V20h-5", fill: "none" }, { r: "draw" }],
    ["path", { d: "M12 22c-1-1.5-3-3-3-5a3 3 0 0 1 6 0c0 2-2 3.5-3 5z", fill: "none" }, { r: "bounce", d: 0.15, y: -1, a: 1.5 }],
    [
      "path",
      { d: "M10.02 19.53L9.33 18.41L9.09 17.73L9 17L9.23 15.85L9.88 14.88L10.85 14.23L12 14L13.15 14.23L14.12 14.88L14.77 15.85L15 17L14.91 17.73L14.67 18.41L13.98 19.53" },
      { r: "bounce", d: 0.15, y: -1, a: 1.5 },
      "cut",
    ],
  ],
});
