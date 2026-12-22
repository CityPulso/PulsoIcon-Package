import { icon } from "../icon.js";

// Adapted from Tabler Icons "hand-finger-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HandFingerOff = icon("HandFingerOff", "hand-finger-off", {
  nodes: [
    ["path", { d: "M8 13v-5" }, { r: "press", a: 0.1, o: [13, 18] }],
    ["path", { d: "M8.06 4.077a1.5 1.5 0 0 1 2.94 .423v2.5m0 4v1" }, { r: "press", a: 0.1, o: [13, 18] }],
    ["path", { d: "M12.063 8.065a1.5 1.5 0 0 1 1.937 1.435v.5" }, { r: "press", a: 0.1, o: [13, 18] }],
    ["path", { d: "M14.06 10.082a1.5 1.5 0 0 1 2.94 .418v1.5" }, { r: "press", a: 0.1, o: [13, 18] }],
    [
      "path",
      {
        d: "M17 11.5a1.5 1.5 0 0 1 3 0v4.5m-.88 3.129a6 6 0 0 1 -5.12 2.871h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47",
      },
      { r: "press", a: 0.1, o: [13, 18] },
    ],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9 10.38L10 11.38L10 12.25L10.13 12.5L10.75 13L11.5 12.88L17.75 19.13L17 20L15.88 20.63L14.5 21L11.75 21L11.63 20.88L11 20.88L10.25 20.63L9.38 20.13L8.5 19.38L7.5 18L7 16.88L6.5 16.25L4.5 12.5L4.75 12.13L5.5 12L7.5 13.88L8.25 14L9 13.25Z",
      },
      { r: "press", a: 0.1, o: [13, 18] },
    ],
    ["path", { d: "M8 13v-5", fill: "none" }, { r: "press", a: 0.1, o: [13, 18] }],
    ["path", { d: "M8 13L8 11.25" }, { r: "press", a: 0.1, o: [13, 18] }, "cut"],
    ["path", { d: "M8.06 4.077a1.5 1.5 0 0 1 2.94 .423v2.5m0 4v1" }, { r: "press", a: 0.1, o: [13, 18] }, "line"],
    ["path", { d: "M12.063 8.065a1.5 1.5 0 0 1 1.937 1.435v.5", fill: "none" }, { r: "press", a: 0.1, o: [13, 18] }],
    ["path", { d: "M14.06 10.082a1.5 1.5 0 0 1 2.94 .418v1.5", fill: "none" }, { r: "press", a: 0.1, o: [13, 18] }],
    [
      "path",
      {
        d: "M17 11.5a1.5 1.5 0 0 1 3 0v4.5m-.88 3.129a6 6 0 0 1 -5.12 2.871h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47",
        fill: "none",
      },
      { r: "press", a: 0.1, o: [13, 18] },
    ],
    ["path", { d: "M7.18 12.18L8 13" }, { r: "press", a: 0.1, o: [13, 18] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
