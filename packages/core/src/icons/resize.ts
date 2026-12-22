import { icon } from "../icon.js";

// Adapted from Tabler Icons "resize" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Resize = icon("Resize", "resize", {
  nodes: [
    ["path", { d: "M4 11v8a1 1 0 0 0 1 1h8m-9 -14v-1a1 1 0 0 1 1 -1h1m5 0h2m5 0h1a1 1 0 0 1 1 1v1m0 5v2m0 5v1a1 1 0 0 1 -1 1h-1" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M4 12h7a1 1 0 0 1 1 1v7" }, { r: "slide", x: 1, y: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 13L11 13L11 19L5 19Z" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M4 11v8a1 1 0 0 0 1 1h8m-9 -14v-1a1 1 0 0 1 1 -1h1m5 0h2m5 0h1a1 1 0 0 1 1 1v1m0 5v2m0 5v1a1 1 0 0 1 -1 1h-1", fill: "none" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M4 12h7a1 1 0 0 1 1 1v7", fill: "none" }, { r: "slide", x: 1, y: -1, a: 2 }],
  ],
});
