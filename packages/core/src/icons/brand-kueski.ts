import { icon } from "../icon.js";

// Drawn after Simple Icons "kueski" (CC0-1.0). Kueski is a trademark of its owner.

export const BrandKueski = icon("BrandKueski", "brand-kueski", {
  nodes: [
    ["rect", { x: "4", y: "9", width: "16", height: "3", rx: "1" }],
    ["path", { d: "M5.5 12l1.5 9h10l1.5-9" }],
    ["path", { d: "M12 9V6.5M12 6.5c0-2.2 1.5-4 4.5-4 0 2.5-1.5 4-4.5 4zM12 6.5c0-2.2-1.5-4-4.5-4 0 2.5 1.5 4 4.5 4z" }, { r: "sway", a: 10, o: [12, 9] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 10L19 10L19 11L5 11Z" }],
    [
      "path",
      {
        d: "M6.75 13L17.25 13L17.25 13.63L17.13 13.75L17.13 14.38L17 14.5L17 15.13L16.88 15.25L16.88 15.88L16.63 16.63L16.63 17.25L16.5 17.38L16.13 20L7.88 20L7.5 17.38L7.38 17.25L7.38 16.63L7.25 16.5L7.13 15.25L7 15.13L7 14.5L6.88 14.38L6.88 13.75L6.75 13.63Z",
      },
    ],
    ["rect", { x: "4", y: "9", width: "16", height: "3", rx: "1", fill: "none" }],
    ["path", { d: "M18.5 12L5.5 12" }, undefined, "cut"],
    ["path", { d: "M5.5 12l1.5 9h10l1.5-9", fill: "none" }],
    ["path", { d: "M12 9V6.5M12 6.5c0-2.2 1.5-4 4.5-4 0 2.5-1.5 4-4.5 4zM12 6.5c0-2.2-1.5-4-4.5-4 0 2.5 1.5 4 4.5 4z" }, { r: "sway", a: 10, o: [12, 9] }, "line"],
  ],
});
