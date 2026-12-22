import { icon } from "../icon.js";

export const SmartphoneRestore = icon("SmartphoneRestore", "smartphone-restore", {
  nodes: [
    ["path", { d: "M12 21H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M10 18h.01" }, { r: "flicker", d: 0.1, o: [10, 18] }],
    ["path", { d: "M14 17a4 4 0 1 0 1.17-2.83L14 16" }, { r: "spin", d: 0.1, a: -360, o: [18, 17] }],
    ["path", { d: "M14 13v3h3" }, { r: "spin", d: 0.1, a: -360, o: [18, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.88 4L16.13 4L16.5 4.13L16.88 4.5L17 4.88L17 9.25L17.63 9.88L13 9.88L12.88 10L12.38 10L11.88 10.25L11.25 10.88L11 11.38L11 11.88L10.88 12L10.88 17.63L10.5 17.13L9.75 17L9 17.75L9.13 18.5L9.75 19L10.5 18.88L10.88 18.38L10.88 20L7.88 20L7.5 19.88L7.13 19.5L7 19.13L7 4.88L7.13 4.5L7.5 4.13Z",
      },
      { r: "press", a: 0.04, o: [12, 12] },
    ],
    ["path", { d: "M12 21H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M10 18h.01" }, { r: "flicker", d: 0.1, o: [10, 18] }, "cut"],
    ["path", { d: "M14 17a4 4 0 1 0 1.17-2.83L14 16" }, { r: "spin", d: 0.1, a: -360, o: [18, 17] }],
    ["path", { d: "M14 13v3h3" }, { r: "spin", d: 0.1, a: -360, o: [18, 17] }, "line"],
  ],
});
