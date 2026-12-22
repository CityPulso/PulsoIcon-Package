import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-cancel" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashCancel = icon("CashCancel", "cash-cancel", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M12 19h-4c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1l0 2.29" }],
    ["path", { d: "M15.641 12.857c-.361 -.518 -.962 -.857 -1.641 -.857c-1.105 0 -2 .895 -2 2c0 .68 .339 1.28 .857 1.641" }],
    ["path", { d: "M16 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "pop", o: [19, 19] }],
    ["path", { d: "M17 21l4 -4" }, { r: "draw", d: 0.25 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6L16 6L16 8L7.5 8L6.75 8.38L6.38 8.75L6 9.5L6 14L4 14Z" }],
    [
      "path",
      {
        d: "M8 10L16.88 10L16.88 12.88L16.63 12.88L16.5 12.25L15.38 11.25L14.75 11L13.38 11L12.25 11.5L11.5 12.25L11.13 13L11 13.38L11 14.75L11.5 15.75L12.25 16.5L12.88 16.63L12.88 18.63L12.25 18L8 18Z",
      },
    ],
    ["path", { d: "M17.25 10L20 10L20 12.5L20.25 12.88L17.25 12.88Z" }],
    ["path", { d: "M13.88 13L14.25 13L14.25 13.13L13.88 13.25L13.25 13.88L13.13 14.25L13 14.25L13.13 13.5L13.5 13.13Z" }],
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3", fill: "none" }],
    ["path", { d: "M12 19h-4c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1l0 2.29", fill: "none" }],
    ["path", { d: "M7 15L7 10L7.08 9.61L7.44 9.17L8 9L17 9" }, undefined, "cut"],
    ["path", { d: "M15.641 12.857c-.361 -.518 -.962 -.857 -1.641 -.857c-1.105 0 -2 .895 -2 2c0 .68 .339 1.28 .857 1.641" }, undefined, "cut"],
    ["path", { d: "M16 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "pop", o: [19, 19] }],
    ["path", { d: "M17 21l4 -4" }, { r: "draw", d: 0.25 }, "line"],
  ],
});
