import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-google-fit" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandGoogleFit = icon("BrandGoogleFit", "brand-google-fit", {
  nodes: [
    [
      "path",
      { d: "M12 8.866l-2.733 -2.734a3.866 3.866 0 0 0 -5.467 5.467l2.733 2.734l5.467 5.467l8.202 -8.201a3.866 3.866 0 0 0 -5.469 -5.466l-8.201 8.2" },
      { r: "beat", o: [12, 12] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 6.13L7.63 6.25L8.75 7L10.63 8.88L6.63 12.88L4.5 10.88L3.88 9.88L3.88 9.25L3.75 9.13L3.88 8L4.25 7.25L5.25 6.38Z" }, { r: "beat", o: [12, 12] }],
    ["path", { d: "M16.88 6.13L18.63 6.25L19.63 7L20.13 7.88L20.13 8.38L20.25 8.5L20.13 9.88L19.5 10.88L12 18.38L8 14.25L15.25 7L15.88 6.5Z" }, { r: "beat", o: [12, 12] }],
    [
      "path",
      { d: "M12 8.866l-2.733 -2.734a3.866 3.866 0 0 0 -5.467 5.467l2.733 2.734l5.467 5.467l8.202 -8.201a3.866 3.866 0 0 0 -5.469 -5.466l-8.201 8.2", fill: "none" },
      { r: "beat", o: [12, 12] },
    ],
    ["path", { d: "M11.77 9.1L6.88 13.98" }, { r: "beat", o: [12, 12] }, "cut"],
  ],
});
