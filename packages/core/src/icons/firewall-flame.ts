import { icon } from "../icon.js";

// Adapted from Tabler Icons "firewall-flame" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FirewallFlame = icon("FirewallFlame", "firewall-flame", {
  nodes: [
    [
      "path",
      { d: "M15.5 16q 2.5 1.5 2.5 -1v-2s4 1.06 4 5c0 1.664 -.649 3.338 -2 4v-.25c0 -.957 -1.053 -1.75 -2 -1.75s-2 .793 -2 1.75v.25c-1.351 -.662 -2 -2 -2 -3.5s1.5 -2.5 1.5 -2.5" },
      { r: "sway", a: 5, o: [18, 22] },
    ],
    ["path", { d: "M9 3v13" }],
    ["path", { d: "M3 9h18" }],
    ["path", { d: "M6 21h-1a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v4" }],
    ["path", { d: "M3 15h7" }],
    ["path", { d: "M15 3v7" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.88 4L8 4L8 8L4 8L4 4.88L4.13 4.5L4.5 4.13Z" }],
    ["path", { d: "M10 4L14 4L14 8L10 8Z" }],
    ["path", { d: "M16 4L19.13 4L19.5 4.13L19.88 4.5L20 4.88L20 8L16 8Z" }],
    ["path", { d: "M4 10L8 10L8 14L4 14Z" }],
    [
      "path",
      {
        d: "M19 14.63L20.13 15.5L20.88 16.88L21 18.5L20.88 18.63L20.88 19.25L20.5 20.13L19 19.13L18.63 19L17.38 19L16.5 19.38L15.5 20.25L15.13 19.5L15.13 19L15 18.88L15 18.38L15.25 17.63L15.63 17.25L16.75 17.63L17.25 17.63L18 17.38L18.63 16.75L18.88 16.25L19 15.88Z",
      },
      { r: "sway", a: 5, o: [18, 22] },
    ],
    [
      "path",
      {
        d: "M15.5 16q 2.5 1.5 2.5 -1v-2s4 1.06 4 5c0 1.664 -.649 3.338 -2 4v-.25c0 -.957 -1.053 -1.75 -2 -1.75s-2 .793 -2 1.75v.25c-1.351 -.662 -2 -2 -2 -3.5s1.5 -2.5 1.5 -2.5",
        fill: "none",
      },
      { r: "sway", a: 5, o: [18, 22] },
    ],
    ["path", { d: "M9 3v13", fill: "none" }],
    ["path", { d: "M9 3.5L9 8.75" }, undefined, "cut"],
    ["path", { d: "M3 9h18", fill: "none" }],
    ["path", { d: "M3.5 9L8.75 9" }, undefined, "cut"],
    ["path", { d: "M6 21h-1a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v4", fill: "none" }],
    ["path", { d: "M3 15h7", fill: "none" }],
    ["path", { d: "M15 3v7" }, undefined, "line"],
  ],
});
