import { icon } from "../icon.js";

// Adapted from Tabler Icons "podium-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PodiumOff = icon("PodiumOff", "podium-off", {
  nodes: [
    ["path", { d: "M12 8h7l-.621 2.485a2 2 0 0 1 -1.94 1.515h-.439m-4 0h-4.439a2 2 0 0 1 -1.94 -1.515l-.621 -2.485h3" }, { r: "rise", a: 2, o: [12, 21] }],
    ["path", { d: "M7 8v-1m.864 -3.106a2.99 2.99 0 0 1 2.136 -.894" }, { r: "rise", a: 2, o: [12, 21] }],
    ["path", { d: "M8 12l1 9" }, { r: "rise", a: 2, o: [12, 21] }],
    ["path", { d: "M15.599 15.613l-.599 5.387" }, { r: "rise", a: 2, o: [12, 21] }],
    ["path", { d: "M7 21h10" }, { r: "rise", a: 2, o: [12, 21] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.38 9L7.63 9L9.63 11L7.38 11L6.88 10.75L6.5 10Z" }, { r: "rise", a: 2, o: [12, 21] }],
    [
      "path",
      { d: "M9.13 13L11.63 13L14.5 15.88L14.13 20L9.88 20L9.88 19.13L9.75 19L9.75 18L9.63 17.88L9.63 16.88L9.5 16.75L9.5 15.75L9.38 15.63L9.38 14.63L9.25 14.5Z" },
      { r: "rise", a: 2, o: [12, 21] },
    ],
    ["path", { d: "M12 8h7l-.621 2.485a2 2 0 0 1 -1.94 1.515h-.439m-4 0h-4.439a2 2 0 0 1 -1.94 -1.515l-.621 -2.485h3", fill: "none" }, { r: "rise", a: 2, o: [12, 21] }],
    ["path", { d: "M11.26 12L8.05 12" }, { r: "rise", a: 2, o: [12, 21] }, "cut"],
    ["path", { d: "M6.25 8L7.25 8" }, { r: "rise", a: 2, o: [12, 21] }, "cut"],
    ["path", { d: "M7 8v-1m.864 -3.106a2.99 2.99 0 0 1 2.136 -.894" }, { r: "rise", a: 2, o: [12, 21] }, "line"],
    ["path", { d: "M8 12l1 9", fill: "none" }, { r: "rise", a: 2, o: [12, 21] }],
    ["path", { d: "M15.599 15.613l-.599 5.387", fill: "none" }, { r: "rise", a: 2, o: [12, 21] }],
    ["path", { d: "M15.52 16.35L15.44 17.08" }, { r: "rise", a: 2, o: [12, 21] }, "cut"],
    ["path", { d: "M7 21h10", fill: "none" }, { r: "rise", a: 2, o: [12, 21] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
