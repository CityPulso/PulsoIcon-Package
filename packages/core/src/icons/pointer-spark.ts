import { icon } from "../icon.js";

// Adapted from Tabler Icons "pointer-spark" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PointerSpark = icon("PointerSpark", "pointer-spark", {
  nodes: [
    [
      "path",
      {
        d: "M15.726 13.17l-.948 -.948l3.113 -2.09c.441 -.238 .688 -.725 .62 -1.221c-.069 -.497 -.439 -.898 -.929 -1.007l-13.582 -3.904l3.904 13.563c.109 .489 .51 .859 1.007 .928c.497 .069 .983 -.179 1.221 -.62l2.09 -3.093l.948 .948",
      },
    ],
    ["path", { d: "M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5" }, { r: "twinkle", o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M19 17.75L20.25 19L19 20.25L17.75 19Z" }, { r: "twinkle", o: [19, 19] }],
    [
      "path",
      {
        d: "M15.726 13.17l-.948 -.948l3.113 -2.09c.441 -.238 .688 -.725 .62 -1.221c-.069 -.497 -.439 -.898 -.929 -1.007l-13.582 -3.904l3.904 13.563c.109 .489 .51 .859 1.007 .928c.497 .069 .983 -.179 1.221 -.62l2.09 -3.093l.948 .948",
        fill: "none",
      },
    ],
    ["path", { d: "M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5", fill: "none" }, { r: "twinkle", o: [19, 19] }],
  ],
});
