import { icon } from "../icon.js";

export const BrandMedium = icon("BrandMedium", "brand-medium", {
  nodes: [
    ["ellipse", { cx: "7", cy: "12", rx: "5", ry: "6" }, { r: "pulse", a: 0.08, o: [7, 12] }],
    ["ellipse", { cx: "16", cy: "12", rx: "2.5", ry: "5.5" }, { r: "pulse", d: 0.1, a: 0.08, o: [16, 12] }],
    ["ellipse", { cx: "21", cy: "12", rx: "1", ry: "5" }, { r: "pulse", d: 0.2, a: 0.08, o: [21, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7 7L7.13 7.13L8.5 7.38L9.13 8L9.75 8.38L10.5 9.63L10.75 11L10.88 11.13L10.88 11.75L11 11.88L10.63 14L9.75 15.63L9.13 16L8.5 16.63L8.13 16.63L7 17L6.88 16.88L5.5 16.63L4.88 16L4.25 15.63L3.5 14.38L3.25 13L3.13 12.88L3.13 12.25L3 12.13L3.38 10L4.25 8.38L4.88 8L5.5 7.38L5.88 7.38Z",
      },
      { r: "pulse", a: 0.08, o: [7, 12] },
    ],
    [
      "path",
      {
        d: "M15.88 7.63L16.13 7.63L16.88 8.63L17 9.38L17.38 10.25L17.38 11.5L17.5 11.63L17.25 14.25L17 14.63L17 15L16.75 15.63L16.13 16.38L15.88 16.38L15.13 15.38L15 14.63L14.63 13.75L14.63 12.5L14.5 12.38L14.75 9.75L15 9.38L15 9L15.25 8.38Z",
      },
      { r: "pulse", d: 0.1, a: 0.08, o: [16, 12] },
    ],
    ["ellipse", { cx: "7", cy: "12", rx: "5", ry: "6", fill: "none" }, { r: "pulse", a: 0.08, o: [7, 12] }],
    ["path", { d: "M12 12L11.81 13.15" }, { r: "pulse", a: 0.08, o: [7, 12] }, "cut"],
    ["path", { d: "M11.81 10.85L12 12" }, { r: "pulse", a: 0.08, o: [7, 12] }, "cut"],
    ["ellipse", { cx: "16", cy: "12", rx: "2.5", ry: "5.5", fill: "none" }, { r: "pulse", d: 0.1, a: 0.08, o: [16, 12] }],
    ["path", { d: "M18.5 12L18.33 13.87" }, { r: "pulse", d: 0.1, a: 0.08, o: [16, 12] }, "cut"],
    ["path", { d: "M13.65 13.64L13.5 12L13.65 10.36" }, { r: "pulse", d: 0.1, a: 0.08, o: [16, 12] }, "cut"],
    ["path", { d: "M18.33 10.13L18.5 12" }, { r: "pulse", d: 0.1, a: 0.08, o: [16, 12] }, "cut"],
    ["ellipse", { cx: "21", cy: "12", rx: "1", ry: "5", fill: "none" }, { r: "pulse", d: 0.2, a: 0.08, o: [21, 12] }],
  ],
});
