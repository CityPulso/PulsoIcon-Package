import { icon } from "../icon.js";

// Adapted from Tabler Icons "quote-open" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const QuoteOpen = icon("QuoteOpen", "quote-open", {
  nodes: [
    ["path", { d: "M14 13h4a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-6q 0 -4 4 -5" }, { r: "pop", d: 0.12, o: [16.5, 14] }],
    ["path", { d: "M5 13h4a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-6q 0 -4 4 -5" }, { r: "pop", o: [7.5, 14] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 14L9 14L9 17L6 17Z" }, { r: "pop", o: [7.5, 14] }],
    ["path", { d: "M15 14L18 14L18 17L15 17Z" }, { r: "pop", d: 0.12, o: [16.5, 14] }],
    ["path", { d: "M14 13h4a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-6q 0 -4 4 -5", fill: "none" }, { r: "pop", d: 0.12, o: [16.5, 14] }],
    ["path", { d: "M5 13h4a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-6q 0 -4 4 -5", fill: "none" }, { r: "pop", o: [7.5, 14] }],
  ],
});
