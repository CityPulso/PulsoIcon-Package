import { icon } from "../icon.js";

// Adapted from Tabler Icons "eye-search" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const EyeSearch = icon("EyeSearch", "eye-search", {
  nodes: [
    ["path", { d: "M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }],
    ["path", { d: "M12 18c-.328 0 -.652 -.017 -.97 -.05c-3.172 -.332 -5.85 -2.315 -8.03 -5.95c2.4 -4 5.4 -6 9 -6c3.465 0 6.374 1.853 8.727 5.558" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", a: 12, o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8" }, { r: "tilt", a: 12, o: [18, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.38 7L12.5 7L12.63 7.13L14 7.25L15.88 8L18 9.63L19.75 11.88L15 11.88L14.88 11L14.63 10.5L13.5 9.38L12.5 9L11.5 9L10.5 9.38L9.63 10.13L9.13 11L9 12.5L9.38 13.5L10.13 14.38L11 14.88L11.88 15L11.88 17L11.25 17L11.13 16.88L10.63 16.88L9.25 16.5L7.13 15.38L5.13 13.38L4.25 12.13L4.25 11.88L5.38 10.38L7.38 8.5L8.88 7.63L10 7.25L11.25 7.13Z",
      },
    ],
    ["path", { d: "M12 11L12.63 11.25L13 12L12 13L11.38 12.75L11 12L11.25 11.38Z" }],
    ["path", { d: "M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, undefined, "cut"],
    ["path", { d: "M12 18c-.328 0 -.652 -.017 -.97 -.05c-3.172 -.332 -5.85 -2.315 -8.03 -5.95c2.4 -4 5.4 -6 9 -6c3.465 0 6.374 1.853 8.727 5.558", fill: "none" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", a: 12, o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8", fill: "none" }, { r: "tilt", a: 12, o: [18, 18] }],
  ],
});
