import { icon } from "../icon.js";

// Adapted from Tabler Icons "shareplay" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Shareplay = icon("Shareplay", "shareplay", {
  nodes: [
    ["path", { d: "M18 18a3 3 0 0 0 3 -3v-8a3 3 0 0 0 -3 -3h-12a3 3 0 0 0 -3 3v8a3 3 0 0 0 3 3" }],
    ["path", { d: "M9 20h6l-3 -5l-3 5" }, { r: "bounce", x: 0, y: -1, a: 1.5, o: [12, 17.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 16.88L13.25 19L10.75 19Z" }, { r: "bounce", x: 0, y: -1, a: 1.5, o: [12, 17.5] }],
    ["path", { d: "M18 18a3 3 0 0 0 3 -3v-8a3 3 0 0 0 -3 -3h-12a3 3 0 0 0 -3 3v8a3 3 0 0 0 3 3", fill: "none" }],
    ["path", { d: "M9 20h6l-3 -5l-3 5", fill: "none" }, { r: "bounce", x: 0, y: -1, a: 1.5, o: [12, 17.5] }],
  ],
});
