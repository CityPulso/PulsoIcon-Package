import { icon } from "../icon.js";

// Drawn after Simple Icons "happycow" (CC0-1.0). HappyCow is a trademark of its owner.

export const BrandHappycow = icon("BrandHappycow", "brand-happycow", {
  nodes: [
    ["path", { d: "M7 13.5a5.5 5.5 0 1 1 10 0" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["ellipse", { cx: "12", cy: "16", rx: "5", ry: "3.5" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["path", { d: "M8 6.5C6.5 5.8 5.8 4.5 6 3" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["path", { d: "M16 6.5c1.5-.7 2.2-2 2-3.5" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["path", { d: "M6.6 9.5H3.5" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["path", { d: "M17.4 9.5h3.1" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["path", { d: "M10 10h.01" }, { r: "blink", d: 0.2, o: [10.005, 10] }],
    ["path", { d: "M14 10h.01" }, { r: "blink", d: 0.2, o: [14.005, 10] }],
    ["path", { d: "M10.5 16h.01" }],
    ["path", { d: "M13.5 16h.01" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.88 6.75L14.25 7.38L15.75 8.75L16.38 10.63L16.13 12.75L15.88 12.5L15.38 12.38L14.5 11.88L13.63 11.63L12.75 11.63L12.63 11.5L11.38 11.5L11.25 11.63L9.88 11.75L8.63 12.38L8.38 12.38L7.88 12.75L7.63 10.63L8.25 8.75L9.75 7.38Z",
      },
      { r: "tilt", a: 6, o: [12, 20] },
    ],
    [
      "path",
      {
        d: "M11.88 13.5L13.63 13.75L15 14.38L15.63 15L15.88 15.75L15.88 16.25L15.63 17L15 17.63L13.63 18.25L11.88 18.5L11.75 18.38L10.38 18.25L9 17.63L8.38 17L8.13 16.25L8.13 15.75L8.38 15L9 14.38L9.5 14.13L9.75 14.13L10.38 13.75L11.75 13.63Z",
      },
      { r: "tilt", a: 6, o: [12, 20] },
    ],
    ["path", { d: "M7 13.5a5.5 5.5 0 1 1 10 0", fill: "none" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["ellipse", { cx: "12", cy: "16", rx: "5", ry: "3.5", fill: "none" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["path", { d: "M7.85 14.17L8.46 13.53L10.09 12.77L12 12.5L13.91 12.77L15.54 13.53L16.15 14.17" }, { r: "tilt", a: 6, o: [12, 20] }, "cut"],
    ["path", { d: "M8 6.5C6.5 5.8 5.8 4.5 6 3", fill: "none" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["path", { d: "M16 6.5c1.5-.7 2.2-2 2-3.5", fill: "none" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["path", { d: "M6.6 9.5H3.5", fill: "none" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["path", { d: "M17.4 9.5h3.1", fill: "none" }, { r: "tilt", a: 6, o: [12, 20] }],
    ["path", { d: "M10 10h.01" }, { r: "blink", d: 0.2, o: [10.005, 10] }, "cut"],
    ["path", { d: "M14 10h.01" }, { r: "blink", d: 0.2, o: [14.005, 10] }, "cut"],
    ["path", { d: "M10.5 16h.01" }, undefined, "cut"],
    ["path", { d: "M13.5 16h.01" }, undefined, "cut"],
  ],
});
