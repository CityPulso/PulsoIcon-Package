import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-airtable" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandAirtable = icon("BrandAirtable", "brand-airtable", {
  nodes: [
    ["path", { d: "M3 10v8l7 -3v-2.6l-7 -2.4" }, { r: "pop", d: 0.15, o: [6.5, 13] }],
    ["path", { d: "M3 6l9 3l9 -3l-9 -3l-9 3" }, { r: "drop", a: 4 }],
    ["path", { d: "M14 12.3v8.7l7 -3v-8l-7 2.3" }, { r: "pop", d: 0.25, o: [17.5, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M11.75 4.13L12.25 4.13L17.88 6L12.25 7.88L11.75 7.88L6.13 6Z" }, { r: "drop", a: 4 }],
    ["path", { d: "M20 11.38L20 17.25L19.13 17.75L17.38 18.38L15 19.5L15 13.13L15.75 12.75L16.88 12.5Z" }, { r: "pop", d: 0.25, o: [17.5, 15] }],
    ["path", { d: "M4 11.5L4.38 11.5L5.5 12L9 13.13L9 14.25L8.13 14.75L6.38 15.38L4 16.5Z" }, { r: "pop", d: 0.15, o: [6.5, 13] }],
    ["path", { d: "M3 10v8l7 -3v-2.6l-7 -2.4", fill: "none" }, { r: "pop", d: 0.15, o: [6.5, 13] }],
    ["path", { d: "M3 6l9 3l9 -3l-9 -3l-9 3", fill: "none" }, { r: "drop", a: 4 }],
    ["path", { d: "M14 12.3v8.7l7 -3v-8l-7 2.3", fill: "none" }, { r: "pop", d: 0.25, o: [17.5, 15] }],
  ],
});
