import { icon } from "../icon.js";

// Adapted from Tabler Icons "wallet-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const WalletOff = icon("WalletOff", "wallet-off", {
  nodes: [
    ["path", { d: "M17 8v-3a1 1 0 0 0 -1 -1h-8m-3.413 .584a2 2 0 0 0 1.413 3.416h2m4 0h6a1 1 0 0 1 1 1v3" }, { r: "pulse", a: 0.04, o: [12, 12] }],
    ["path", { d: "M19 19a1 1 0 0 1 -1 1h-12a2 2 0 0 1 -2 -2v-12" }, { r: "pulse", a: 0.04, o: [12, 12] }],
    ["path", { d: "M16 12h4v4m-4 0a2 2 0 0 1 -2 -2" }, { r: "slide", x: 1, a: 1.5, o: [18, 14] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 8.88L5.38 9L7.63 9L13 14.38L13.13 15L13.63 15.88L14.5 16.63L15.63 17L17.63 19L5.88 19L5.5 18.88L5.13 18.5L5 18.13Z" }, { r: "pulse", a: 0.04, o: [12, 12] }],
    ["path", { d: "M17 8v-3a1 1 0 0 0 -1 -1h-8m-3.413 .584a2 2 0 0 0 1.413 3.416h2m4 0h6a1 1 0 0 1 1 1v3" }, { r: "pulse", a: 0.04, o: [12, 12] }, "line"],
    ["path", { d: "M19 19a1 1 0 0 1 -1 1h-12a2 2 0 0 1 -2 -2v-12", fill: "none" }, { r: "pulse", a: 0.04, o: [12, 12] }],
    ["path", { d: "M16 12h4v4m-4 0a2 2 0 0 1 -2 -2", fill: "none" }, { r: "slide", x: 1, a: 1.5, o: [18, 14] }],
    ["path", { d: "M15.06 15.76L14.59 15.41L14.24 14.94" }, { r: "slide", x: 1, a: 1.5, o: [18, 14] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
