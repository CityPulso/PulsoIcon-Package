import { icon } from "../icon.js";

// Adapted from Tabler Icons "phone-pin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PhonePin = icon("PhonePin", "phone-pin", {
  nodes: [
    ["path", { d: "M12.165 19.513c-5.157 -2.426 -8.8 -7.518 -9.165 -13.513c0 -1.105 .895 -2 2 -2h4l2 5l-2.5 1.5c.928 1.883 2.373 3.454 4.156 4.537" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M18.63 16.13L19.38 16.13L20.13 16.38L20.63 17L20.88 17.63L20.88 18.5L20.63 19L20.25 19.63L19.13 20.63L18.88 20.63L17.75 19.63L17.13 18.5L17.13 17.63L17.38 17L17.88 16.38Z",
      },
      { r: "bounce", y: -1, a: 2 },
    ],
    ["path", { d: "M12.165 19.513c-5.157 -2.426 -8.8 -7.518 -9.165 -13.513c0 -1.105 .895 -2 2 -2h4l2 5l-2.5 1.5c.928 1.883 2.373 3.454 4.156 4.537", fill: "none" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879", fill: "none" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }, "cut"],
  ],
});
