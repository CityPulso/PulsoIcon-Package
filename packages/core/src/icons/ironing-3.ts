import { icon } from "../icon.js";

// Adapted from Tabler Icons "ironing-3" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Ironing3 = icon("Ironing3", "ironing-3", {
  nodes: [
    ["path", { d: "M12 15h.01" }, { r: "flicker", d: 0.25 }],
    ["path", { d: "M9 6h7.459a3 3 0 0 1 2.959 2.507l.577 3.464l.81 4.865a1 1 0 0 1 -.985 1.164h-16.82a7 7 0 0 1 7 -7h9.8" }, { r: "slide", x: -1, y: 0, a: 1.5, o: [12, 12] }],
    ["path", { d: "M9 15h.01" }, { r: "flicker", d: 0.15 }],
    ["path", { d: "M15 15h.01" }, { r: "flicker", d: 0.35 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M9.63 12L19 12L19 12.63L19.13 12.75L19.13 13.38L19.38 14.13L19.75 17L4.13 17L4.38 15.88L5 14.63L5.75 13.75L6.63 13L7.88 12.38L8.25 12.38L8.75 12.13L9.5 12.13Z" },
      { r: "slide", x: -1, y: 0, a: 1.5, o: [12, 12] },
    ],
    ["path", { d: "M12 15h.01" }, { r: "flicker", d: 0.25 }, "cut"],
    [
      "path",
      { d: "M9 6h7.459a3 3 0 0 1 2.959 2.507l.577 3.464l.81 4.865a1 1 0 0 1 -.985 1.164h-16.82a7 7 0 0 1 7 -7h9.8", fill: "none" },
      { r: "slide", x: -1, y: 0, a: 1.5, o: [12, 12] },
    ],
    ["path", { d: "M9 15h.01" }, { r: "flicker", d: 0.15 }, "cut"],
    ["path", { d: "M15 15h.01" }, { r: "flicker", d: 0.35 }, "cut"],
  ],
});
