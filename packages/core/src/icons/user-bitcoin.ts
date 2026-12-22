import { icon } from "../icon.js";

// Adapted from Tabler Icons "user-bitcoin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const UserBitcoin = icon("UserBitcoin", "user-bitcoin", {
  text: true,
  nodes: [
    ["path", { d: "M17 21v-6m2 0v-1.5m0 9v-1.5m-2 -3h3m-1 0h.5a1.5 1.5 0 0 1 0 3h-3.5m3 -3h.5a1.5 1.5 0 0 0 0 -3h-3.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" }, { r: "bounce", x: 0, y: -1, a: 1, o: [12, 7] }],
    ["path", { d: "M6 21v-2a4 4 0 0 1 4 -4h3" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4L12.13 4.13L13.13 4.25L14.13 4.88L14.75 5.88L14.88 6.88L15 7L14.88 7.13L14.75 8.13L14.13 9.13L13.13 9.75L12.13 9.88L12 10L11.88 9.88L10.88 9.75L9.88 9.13L9.25 8.13L9.13 7.13L9 7L9.13 6.88L9.25 5.88L9.88 4.88L10.88 4.25L11.88 4.13Z",
      },
      { r: "bounce", x: 0, y: -1, a: 1, o: [12, 7] },
    ],
    ["path", { d: "M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0", fill: "none" }, { r: "bounce", x: 0, y: -1, a: 1, o: [12, 7] }],
    ["path", { d: "M6 21v-2a4 4 0 0 1 4 -4h3", fill: "none" }],
    ["path", { d: "M17 21v -6", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 15v -1.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 22.5v -1.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M17 18h 3", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 18h 0.5 a 1.5 1.5 0 0 1 0 3 h -3.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 18h 0.5 a 1.5 1.5 0 0 0 0 -3 h -3.5", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
