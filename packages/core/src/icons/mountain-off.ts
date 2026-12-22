import { icon } from "../icon.js";

// Adapted from Tabler Icons "mountain-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MountainOff = icon("MountainOff", "mountain-off", {
  nodes: [
    ["path", { d: "M18.281 14.26l-4.201 -8.872a2.3 2.3 0 0 0 -4.158 0l-.165 .349m-1.289 2.719l-5.468 11.544h17" }, { r: "rise", a: 2, o: [12, 20] }],
    ["path", { d: "M7.5 11l2 2.5l2 -2" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7.5 12.75L9.25 14.5L10 14.38L11.5 12.88L17.63 19L4.63 19L5 18L5.25 17.75L5.38 17.25L7.5 13Z" }, { r: "rise", a: 2, o: [12, 20] }],
    ["path", { d: "M18.281 14.26l-4.201 -8.872a2.3 2.3 0 0 0 -4.158 0l-.165 .349m-1.289 2.719l-5.468 11.544h17", fill: "none" }, { r: "rise", a: 2, o: [12, 20] }],
    ["path", { d: "M7.5 11l2 2.5l2 -2", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M9.19 13.12L9.5 13.5" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
