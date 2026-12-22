import { icon } from "../icon.js";

// Drawn after Simple Icons "flask" (CC0-1.0). Flask is a trademark of its owner.
export const BrandFlask = icon("BrandFlask", "brand-flask", {
  nodes: [
    ["path", { d: "M2.5 6.5C4 13 8.5 18 15 18.5c2.5.2 4.5 0 6.5-1" }, { r: "tilt", a: 6, o: [21, 17.5] }],
    ["path", { d: "M8.5 3c1 4.5 3.5 8 7.5 9.5 2.5 1 4.5 2.5 5.5 5" }, { r: "tilt", a: 6, o: [21, 17.5] }],
    ["path", { d: "M2.5 6.5c1.5-1.5 4-3 6-3.5" }, { r: "tilt", a: 6, o: [21, 17.5] }],
    ["path", { d: "M6.5 11.5c2-.8 3.5-1.8 4.5-3.5" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M7.5 4.38L7.88 4.38L7.88 4.75L8.25 5.5L8.38 6.13L9.5 8.38L8.25 9.5L6 10.63L5.5 11.25L4.88 10.25L4.88 10L4.13 8.5L4 7.75L3.63 6.88L5.5 5.38Z" },
      { r: "tilt", a: 6, o: [21, 17.5] },
    ],
    [
      "path",
      {
        d: "M10.75 10L12.38 11.63L13.63 12.5L18 14.63L19.38 15.88L20.13 17L18.88 17.38L18.25 17.38L18.13 17.5L16.75 17.5L16.63 17.63L16.5 17.5L14.88 17.5L14.75 17.38L12.75 17.13L12.38 16.88L11.13 16.5L9.13 15.38L7.5 14L6.25 12.5L6.88 12.5L8.25 11.88L9.63 11Z",
      },
      { r: "tilt", a: 6, o: [21, 17.5] },
    ],
    ["path", { d: "M2.5 6.5C4 13 8.5 18 15 18.5c2.5.2 4.5 0 6.5-1", fill: "none" }, { r: "tilt", a: 6, o: [21, 17.5] }],
    ["path", { d: "M8.5 3c1 4.5 3.5 8 7.5 9.5 2.5 1 4.5 2.5 5.5 5", fill: "none" }, { r: "tilt", a: 6, o: [21, 17.5] }],
    ["path", { d: "M2.5 6.5c1.5-1.5 4-3 6-3.5", fill: "none" }, { r: "tilt", a: 6, o: [21, 17.5] }],
    ["path", { d: "M6.5 11.5c2-.8 3.5-1.8 4.5-3.5" }, { r: "draw", d: 0.15 }, "line"],
  ],
});
