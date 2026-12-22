import { icon } from "../icon.js";

// Adapted from Tabler Icons "ironing-steam" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const IroningSteam = icon("IroningSteam", "ironing-steam", {
  nodes: [
    ["path", { d: "M12 19v2" }, { r: "float", d: 0.1, a: 1 }],
    ["path", { d: "M9 4h7.459a3 3 0 0 1 2.959 2.507l.577 3.464l.81 4.865a1 1 0 0 1 -.985 1.164h-16.82a7 7 0 0 1 7 -7h9.8" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M8 19l-1 2" }, { r: "float", d: 0.15, a: 1 }],
    ["path", { d: "M16 19l1 2" }, { r: "float", d: 0.2, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M9.63 10L19 10L19 10.63L19.13 10.75L19.13 11.38L19.38 12.13L19.75 15L4.13 15L4.38 13.88L5 12.63L5.75 11.75L6.63 11L7.88 10.38L8.25 10.38L8.75 10.13L9.5 10.13Z" },
      { r: "slide", x: -1, a: 1.5 },
    ],
    ["path", { d: "M12 19v2", fill: "none" }, { r: "float", d: 0.1, a: 1 }],
    ["path", { d: "M9 4h7.459a3 3 0 0 1 2.959 2.507l.577 3.464l.81 4.865a1 1 0 0 1 -.985 1.164h-16.82a7 7 0 0 1 7 -7h9.8", fill: "none" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M8 19l-1 2", fill: "none" }, { r: "float", d: 0.15, a: 1 }],
    ["path", { d: "M16 19l1 2", fill: "none" }, { r: "float", d: 0.2, a: 1 }],
  ],
});
