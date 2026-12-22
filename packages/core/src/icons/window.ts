import { icon } from "../icon.js";

// Adapted from Tabler Icons "window" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Window = icon("Window", "window", {
  nodes: [
    ["path", { d: "M12 3c-3.866 0 -7 3.272 -7 7v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1 -1v-10c0 -3.728 -3.134 -7 -7 -7" }],
    ["path", { d: "M5 13l14 0" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M12 3l0 18" }, { r: "draw" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10.75 4.13L11 4.13L11 12L6 12L6.13 8.75L6.5 7.63L7 6.75L8.5 5.13L9.63 4.5Z" }],
    ["path", { d: "M13 4.13L14.38 4.5L15.13 4.88L17 6.75L17.5 7.63L17.88 8.75L18 12L13 12Z" }],
    ["path", { d: "M6 14L11 14L11 20L6 20Z" }],
    ["path", { d: "M13 14L18 14L18 20L13 20Z" }],
    ["path", { d: "M12 3c-3.866 0 -7 3.272 -7 7v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1 -1v-10c0 -3.728 -3.134 -7 -7 -7", fill: "none" }],
    ["path", { d: "M5 13l14 0" }, { r: "draw", d: 0.15 }, "cut"],
    ["path", { d: "M12 3l0 18" }, { r: "draw" }, "cut"],
  ],
});
