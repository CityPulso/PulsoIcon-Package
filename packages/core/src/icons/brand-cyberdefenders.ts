import { icon } from "../icon.js";

// Drawn after Simple Icons "cyberdefenders" (CC0-1.0). CyberDefenders is a trademark of its owner.
export const BrandCyberdefenders = icon("BrandCyberdefenders", "brand-cyberdefenders", {
  nodes: [
    ["path", { d: "M6.5 10 8 4.5c2-1.2 6.5-1.5 9 0l1 5" }, { r: "lift", y: -1, a: -8, o: [12, 9] }],
    ["path", { d: "M2 9.5c4 2.5 15 2.5 20-1" }, { r: "lift", y: -1, a: -8, o: [12, 9] }],
    ["path", { d: "M8.5 14v7h3a3.5 3.5 0 0 0 3.5-3.5V14" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.63 4.5L14.5 4.63L16 5.13L16.25 5.75L16.25 6.25L16.38 6.38L16.38 6.88L16.5 7L16.5 7.5L16.63 7.63L16.63 8.13L17 9.5L14.75 9.88L14.63 10L12.25 10.13L12.13 10.25L8.88 10.25L8.75 10.13L7.88 10.13L7.63 10L7.75 9.13L8 8.63L8.13 7.75L8.38 7.25L8.38 6.88L8.88 5.25L9.25 5L9.63 5L10.13 4.75L11.5 4.63Z",
      },
      { r: "lift", y: -1, a: -8, o: [12, 9] },
    ],
    ["path", { d: "M6.5 10 8 4.5c2-1.2 6.5-1.5 9 0l1 5", fill: "none" }, { r: "lift", y: -1, a: -8, o: [12, 9] }],
    ["path", { d: "M2 9.5c4 2.5 15 2.5 20-1", fill: "none" }, { r: "lift", y: -1, a: -8, o: [12, 9] }],
    ["path", { d: "M8.5 14v7h3a3.5 3.5 0 0 0 3.5-3.5V14", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
