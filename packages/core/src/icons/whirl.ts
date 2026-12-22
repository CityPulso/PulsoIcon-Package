import { icon } from "../icon.js";

// Adapted from Tabler Icons "whirl" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Whirl = icon("Whirl", "whirl", {
  nodes: [
    ["path", { d: "M14 12a2 2 0 1 0 -4 0a2 2 0 0 0 4 0" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M12 21c-3.314 0 -6 -2.462 -6 -5.5s2.686 -5.5 6 -5.5" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M21 12c0 3.314 -2.462 6 -5.5 6s-5.5 -2.686 -5.5 -6" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M12 14c3.314 0 6 -2.462 6 -5.5s-2.686 -5.5 -6 -5.5" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M14 12c0 -3.314 -2.462 -6 -5.5 -6s-5.5 2.686 -5.5 6" }, { r: "spin", o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 11L12.63 11.25L13 12L12.75 12.63L12 13L11.38 12.75L11 12L11.25 11.38Z" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M14 12a2 2 0 1 0 -4 0a2 2 0 0 0 4 0", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M13.25 10.48L12.77 10.15" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M10.48 10.75L10.15 11.23" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M10.75 13.52L11.23 13.85" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M13.52 13.25L13.85 12.77" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M12 21c-3.314 0 -6 -2.462 -6 -5.5s2.686 -5.5 6 -5.5", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M21 12c0 3.314 -2.462 6 -5.5 6s-5.5 -2.686 -5.5 -6", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M12 14c3.314 0 6 -2.462 6 -5.5s-2.686 -5.5 -6 -5.5", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M14 12c0 -3.314 -2.462 -6 -5.5 -6s-5.5 2.686 -5.5 6", fill: "none" }, { r: "spin", o: [12, 12] }],
  ],
});
