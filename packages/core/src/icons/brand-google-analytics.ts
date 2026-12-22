import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-google-analytics" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandGoogleAnalytics = icon("BrandGoogleAnalytics", "brand-google-analytics", {
  nodes: [
    [
      "path",
      { d: "M10 10.105a1.105 1.105 0 0 1 1.105 -1.105h1.79a1.105 1.105 0 0 1 1.105 1.105v9.79a1.105 1.105 0 0 1 -1.105 1.105h-1.79a1.105 1.105 0 0 1 -1.105 -1.105l0 -9.79" },
      { r: "grow", d: 0.1, o: [12, 21] },
    ],
    [
      "path",
      { d: "M17 4.105a1.105 1.105 0 0 1 1.105 -1.105h1.79a1.105 1.105 0 0 1 1.105 1.105v15.79a1.105 1.105 0 0 1 -1.105 1.105h-1.79a1.105 1.105 0 0 1 -1.105 -1.105l0 -15.79" },
      { r: "grow", d: 0.2, o: [19, 21] },
    ],
    ["path", { d: "M3 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", o: [5, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18.13 4L19.88 4L20 4.13L20 19.88L19.88 20L18.13 20L18 19.88L18 4.13Z" }, { r: "grow", d: 0.2, o: [19, 21] }],
    ["path", { d: "M11.13 10L12.88 10L13 10.13L13 19.88L12.88 20L11.13 20L11 19.88L11 10.13Z" }, { r: "grow", d: 0.1, o: [12, 21] }],
    [
      "path",
      {
        d: "M10 10.105a1.105 1.105 0 0 1 1.105 -1.105h1.79a1.105 1.105 0 0 1 1.105 1.105v9.79a1.105 1.105 0 0 1 -1.105 1.105h-1.79a1.105 1.105 0 0 1 -1.105 -1.105l0 -9.79",
        fill: "none",
      },
      { r: "grow", d: 0.1, o: [12, 21] },
    ],
    [
      "path",
      {
        d: "M17 4.105a1.105 1.105 0 0 1 1.105 -1.105h1.79a1.105 1.105 0 0 1 1.105 1.105v15.79a1.105 1.105 0 0 1 -1.105 1.105h-1.79a1.105 1.105 0 0 1 -1.105 -1.105l0 -15.79",
        fill: "none",
      },
      { r: "grow", d: 0.2, o: [19, 21] },
    ],
    ["path", { d: "M3 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", o: [5, 19] }],
  ],
});
