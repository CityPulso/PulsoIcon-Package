import { icon } from "../icon.js";

export const RectangleEllipsisCheck = icon("RectangleEllipsisCheck", "rectangle-ellipsis-check", {
  nodes: [
    ["path", { d: "M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M7 12h.01" }, { r: "bounce", d: 0.05, y: -1, a: 1.5, o: [7.005, 12] }],
    ["path", { d: "M12 12h.01" }, { r: "bounce", d: 0.13, y: -1, a: 1.5, o: [12.005, 12] }],
    ["path", { d: "M17 12h.01" }, { r: "bounce", d: 0.21, y: -1, a: 1.5, o: [17.005, 12] }],
    ["path", { d: "m15 19 2 2 4-4" }, { r: "draw", d: 0.3, o: [18, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M3.88 7L20.13 7L20.5 7.13L20.88 7.5L21 7.88L21 12.25L21.5 12.88L21.88 13L21.88 13.88L17.25 13.88L17.25 13L17.88 12.5L18 11.75L17.5 11.13L16.75 11L16.13 11.5L16 12.25L16.5 12.88L16.88 13L16.88 13.88L14 13.88L13.88 14L13.25 14L12.63 12.75L13 12.25L13 11.75L12.5 11.13L11.75 11L11.13 11.5L11 12.25L11.5 12.88L12.25 13L12.88 14.13L12 15.38L11.88 17L3.88 17L3.5 16.88L3.13 16.5L3 16.13L3 7.88L3.13 7.5L3.5 7.13Z",
      },
      { r: "press", a: 0.04, o: [12, 12] },
    ],
    ["path", { d: "M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M7 12h.01" }, { r: "bounce", d: 0.05, y: -1, a: 1.5, o: [7.005, 12] }, "cut"],
    ["path", { d: "M12 12h.01" }, { r: "bounce", d: 0.13, y: -1, a: 1.5, o: [12.005, 12] }, "cut"],
    ["path", { d: "M17 12h.01" }, { r: "bounce", d: 0.21, y: -1, a: 1.5, o: [17.005, 12] }, "cut"],
    ["path", { d: "m15 19 2 2 4-4", fill: "none" }, { r: "draw", d: 0.3, o: [18, 19] }],
  ],
});
