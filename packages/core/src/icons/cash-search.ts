import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-search" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashSearch = icon("CashSearch", "cash-search", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M11.071 19h-3.071c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v1.674" }],
    ["path", { d: "M14.344 12.029c-.112 -.019 -.227 -.029 -.344 -.029c-1.105 0 -2 .895 -2 2c0 .117 .01 .232 .029 .344" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8" }, { r: "tilt", o: [18, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6L16 6L16 8L7.5 8L6.75 8.38L6.38 8.75L6 9.5L6 14L4 14Z" }],
    ["path", { d: "M8 10L16.88 10L16.88 11.88L15.38 11.88L15.25 11.5L14.63 11L13.38 11L13 11.13L12.25 11.5L11.5 12.25L11 13.38L11 14.63L11.13 14.88L8 14.88Z" }],
    ["path", { d: "M17.25 10L20 10L20 11.88L17.25 11.88Z" }],
    ["path", { d: "M8 15.25L11.63 15.25L11.88 15.38L11.88 18.38L11.38 18L8 18Z" }],
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3", fill: "none" }],
    ["path", { d: "M11.071 19h-3.071c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v1.674", fill: "none" }],
    ["path", { d: "M7 15L7 10L7.08 9.61L7.44 9.17L8 9L17 9" }, undefined, "cut"],
    ["path", { d: "M14.344 12.029c-.112 -.019 -.227 -.029 -.344 -.029c-1.105 0 -2 .895 -2 2c0 .117 .01 .232 .029 .344" }, undefined, "cut"],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8", fill: "none" }, { r: "tilt", o: [18, 18] }],
  ],
});
