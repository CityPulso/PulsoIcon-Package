import { icon } from "../icon.js";

// Drawn after Simple Icons "untappd" (CC0-1.0). Untappd is a trademark of its owner.

export const BrandUntappd = icon("BrandUntappd", "brand-untappd", {
  nodes: [
    ["path", { d: "M2.75 18.9 L6.26 11.71 L9.6 10.56 L10.75 13.91 L7.25 21.1z" }, { r: "tilt", a: 6, o: [5, 20] }],
    ["path", { d: "M9.6 10.56L12.23 5.17" }, { r: "tilt", a: 6, o: [5, 20] }],
    ["path", { d: "M16.75 21.1 L13.25 13.91 L14.4 10.56 L17.74 11.71 L21.25 18.9z" }, { r: "tilt", a: -6, o: [19, 20] }],
    ["path", { d: "M14.4 10.56L11.77 5.17" }, { r: "tilt", a: -6, o: [19, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M8.88 11.88L9 11.88L9 12.13L9.25 12.5L9.63 14L6.75 19.75L4.25 18.5L4.13 18.25L4.38 18L4.5 17.5L5.38 16L5.38 15.75L6.88 12.88L6.88 12.63Z" },
      { r: "tilt", a: 6, o: [5, 20] },
    ],
    [
      "path",
      {
        d: "M15 11.88L17.13 12.63L17.13 12.88L18.63 15.75L18.63 16L19 16.5L19 16.75L19.5 17.5L19.63 18L19.88 18.25L19.75 18.5L17.25 19.75L16.5 18.38L16.25 17.63L16 17.38L16 17.13L14.75 14.75L14.75 14.5L14.38 14Z",
      },
      { r: "tilt", a: -6, o: [19, 20] },
    ],
    ["path", { d: "M2.75 18.9 L6.26 11.71 L9.6 10.56 L10.75 13.91 L7.25 21.1z", fill: "none" }, { r: "tilt", a: 6, o: [5, 20] }],
    ["path", { d: "M9.6 10.56L12.23 5.17", fill: "none" }, { r: "tilt", a: 6, o: [5, 20] }],
    ["path", { d: "M16.75 21.1 L13.25 13.91 L14.4 10.56 L17.74 11.71 L21.25 18.9z", fill: "none" }, { r: "tilt", a: -6, o: [19, 20] }],
    ["path", { d: "M14.4 10.56L11.77 5.17", fill: "none" }, { r: "tilt", a: -6, o: [19, 20] }],
  ],
});
