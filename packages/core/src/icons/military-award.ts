import { icon } from "../icon.js";

// Adapted from Tabler Icons "military-award" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MilitaryAward = icon("MilitaryAward", "military-award", {
  nodes: [
    ["path", { d: "M8 13a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" }, { r: "swing", a: 10, o: [12, 9] }],
    ["path", { d: "M8.5 10.5l-1 -2.5h-5.5l2.48 5.788a2 2 0 0 0 1.84 1.212h2.18" }],
    ["path", { d: "M15.5 10.5l1 -2.5h5.5l-2.48 5.788a2 2 0 0 1 -1.84 1.212h-2.18" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3.5 9L6.75 9L6.88 9.13L7.13 10L7.5 10.63L7 12.5L7.13 14L6.25 14L5.5 13.63L5 12.25L4.13 10.5L3.88 9.63Z" }],
    ["path", { d: "M17.25 9L20.5 9L20.13 9.63L19.88 10.5L19 12.25L18.5 13.63L17.75 14L16.88 14L17 12.5L16.88 12.38L16.75 11.25L16.5 10.88L16.5 10.63Z" }],
    [
      "path",
      {
        d: "M12 10L12.13 10.13L13.13 10.25L14.13 10.88L14.75 11.88L14.88 12.88L15 13L14.88 13.13L14.75 14.13L14.13 15.13L13.13 15.75L12.13 15.88L12 16L11.88 15.88L10.88 15.75L9.88 15.13L9.25 14.13L9.13 13.13L9 13L9.13 12.88L9.25 11.88L9.88 10.88L10.88 10.25L11.88 10.13Z",
      },
      { r: "swing", a: 10, o: [12, 9] },
    ],
    ["path", { d: "M8 13a4 4 0 1 0 8 0a4 4 0 1 0 -8 0", fill: "none" }, { r: "swing", a: 10, o: [12, 9] }],
    ["path", { d: "M8 13L8.3 14.53L8.43 14.72" }, { r: "swing", a: 10, o: [12, 9] }, "cut"],
    ["path", { d: "M15.57 14.72L15.7 14.53L16 13L15.7 11.47L15.08 10.54" }, { r: "swing", a: 10, o: [12, 9] }, "cut"],
    ["path", { d: "M8.92 10.54L8.3 11.47L8 13" }, { r: "swing", a: 10, o: [12, 9] }, "cut"],
    ["path", { d: "M8.5 10.5l-1 -2.5h-5.5l2.48 5.788a2 2 0 0 0 1.84 1.212h2.18", fill: "none" }],
    ["path", { d: "M15.5 10.5l1 -2.5h5.5l-2.48 5.788a2 2 0 0 1 -1.84 1.212h-2.18", fill: "none" }],
  ],
});
