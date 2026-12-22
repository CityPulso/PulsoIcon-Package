import { icon } from "../icon.js";

// Drawn after Simple Icons "audacity" (CC0-1.0). Audacity is a trademark of its owner.
export const BrandAudacity = icon("BrandAudacity", "brand-audacity", {
  nodes: [
    [
      "path",
      {
        d: "M3 14h2a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 5 21H4.5A1.5 1.5 0 0 1 3 19.5V12a9 9 0 0 1 18 0v7.5a1.5 1.5 0 0 1-1.5 1.5H19a1.5 1.5 0 0 1-1.5-1.5v-4A1.5 1.5 0 0 1 19 14h2",
      },
    ],
    ["path", { d: "M10 15v3" }, { r: "grow", o: [10, 16.5], d: 0.1 }],
    ["path", { d: "M12 12v9" }, { r: "grow", o: [12, 16.5] }],
    ["path", { d: "M14 14v5" }, { r: "grow", o: [14, 16.5], d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 15L5.13 15L5.5 15.38L5.5 19.63L5.13 20L4.38 20L4 19.63Z" }],
    ["path", { d: "M18.88 15L20 15L20 19.63L19.63 20L18.88 20L18.5 19.63L18.5 15.38Z" }],
    [
      "path",
      {
        d: "M3 14h2a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 5 21H4.5A1.5 1.5 0 0 1 3 19.5V12a9 9 0 0 1 18 0v7.5a1.5 1.5 0 0 1-1.5 1.5H19a1.5 1.5 0 0 1-1.5-1.5v-4A1.5 1.5 0 0 1 19 14h2",
        fill: "none",
      },
    ],
    ["path", { d: "M10 15v3", fill: "none" }, { r: "grow", o: [10, 16.5], d: 0.1 }],
    ["path", { d: "M12 12v9", fill: "none" }, { r: "grow", o: [12, 16.5] }],
    ["path", { d: "M14 14v5", fill: "none" }, { r: "grow", o: [14, 16.5], d: 0.15 }],
  ],
});
