import { icon } from "../icon.js";

// Adapted from Tabler Icons "headset-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HeadsetOff = icon("HeadsetOff", "headset-off", {
  nodes: [
    ["path", { d: "M4 14v-3c0 -1.953 .7 -3.742 1.862 -5.13m2.182 -1.825a8 8 0 0 1 11.956 6.955v3" }, { r: "pulse", a: 0.04, o: [12, 13] }],
    ["path", { d: "M18 19c0 1.657 -2.686 3 -6 3" }, { r: "draw", d: 0.2, o: [12, 12] }],
    ["path", { d: "M4 14a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2v-3" }, { r: "pulse", a: 0.04, o: [12, 13] }],
    [
      "path",
      { d: "M16.169 12.18c.253 -.115 .534 -.18 .831 -.18h1a2 2 0 0 1 2 2v2m-1.183 2.826c-.25 .112 -.526 .174 -.817 .174h-1a2 2 0 0 1 -2 -2v-2" },
      { r: "pulse", a: 0.04, o: [12, 13] },
    ],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M5.88 13L7.13 13L7.5 13.13L7.88 13.5L8 13.88L8 17.13L7.88 17.5L7.5 17.88L7.13 18L5.88 18L5.5 17.88L5.13 17.5L5 17.13L5 13.88L5.13 13.5L5.5 13.13Z" },
      { r: "pulse", a: 0.04, o: [12, 13] },
    ],
    ["path", { d: "M4 14v-3c0 -1.953 .7 -3.742 1.862 -5.13m2.182 -1.825a8 8 0 0 1 11.956 6.955v3", fill: "none" }, { r: "pulse", a: 0.04, o: [12, 13] }],
    ["path", { d: "M18 19c0 1.657 -2.686 3 -6 3", fill: "none" }, { r: "draw", d: 0.2, o: [12, 12] }],
    ["path", { d: "M4 14a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2v-3", fill: "none" }, { r: "pulse", a: 0.04, o: [12, 13] }],
    ["path", { d: "M4.59 12.59L4.89 12.34" }, { r: "pulse", a: 0.04, o: [12, 13] }, "cut"],
    [
      "path",
      { d: "M16.169 12.18c.253 -.115 .534 -.18 .831 -.18h1a2 2 0 0 1 2 2v2m-1.183 2.826c-.25 .112 -.526 .174 -.817 .174h-1a2 2 0 0 1 -2 -2v-2", fill: "none" },
      { r: "pulse", a: 0.04, o: [12, 13] },
    ],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
