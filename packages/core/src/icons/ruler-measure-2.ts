import { icon } from "../icon.js";

// Adapted from Tabler Icons "ruler-measure-2" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const RulerMeasure2 = icon("RulerMeasure2", "ruler-measure-2", {
  nodes: [
    ["path", { d: "M12 19.875c0 .621 -.512 1.125 -1.143 1.125h-5.714a1.134 1.134 0 0 1 -1.143 -1.125v-15.875a1 1 0 0 1 1 -1h5.857c.631 0 1.143 .504 1.143 1.125l0 15.75" }],
    ["path", { d: "M12 9h-2" }, { r: "growX", d: 0.1, o: [12, 9] }],
    ["path", { d: "M12 6h-3" }, { r: "growX", d: 0.05, o: [12, 6] }],
    ["path", { d: "M12 12h-3" }, { r: "growX", d: 0.15, o: [12, 12] }],
    ["path", { d: "M12 18h-3" }, { r: "growX", d: 0.25, o: [12, 18] }],
    ["path", { d: "M12 15h-2" }, { r: "growX", d: 0.2, o: [12, 15] }],
    ["path", { d: "M21 3h-4" }, { r: "pop", d: 0.3, o: [19, 3] }],
    ["path", { d: "M19 3v18" }, { r: "grow", o: [19, 12] }],
    ["path", { d: "M21 21h-4" }, { r: "pop", d: 0.3, o: [19, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5 4L10.88 4L11 4.13L11 5L8.75 5L8 5.75L8.13 6.5L8.75 7L11 7L11 8L9.75 8L9 8.75L9 9.25L9.5 9.88L9.75 10L11 10L11 11L8.75 11L8 11.75L8.13 12.5L8.75 13L11 13L11 14L9.75 14L9 14.75L9 15.25L9.5 15.88L9.75 16L11 16L11 17L8.75 17L8 17.75L8.13 18.5L8.75 19L11 19L11 19.88L10.88 20L5.13 20L5 19.88Z",
      },
    ],
    [
      "path",
      { d: "M12 19.875c0 .621 -.512 1.125 -1.143 1.125h-5.714a1.134 1.134 0 0 1 -1.143 -1.125v-15.875a1 1 0 0 1 1 -1h5.857c.631 0 1.143 .504 1.143 1.125l0 15.75", fill: "none" },
    ],
    ["path", { d: "M12 9h-2", fill: "none" }, { r: "growX", d: 0.1, o: [12, 9] }],
    ["path", { d: "M11.5 9L10 9" }, { r: "growX", d: 0.1, o: [12, 9] }, "cut"],
    ["path", { d: "M12 6h-3" }, { r: "growX", d: 0.05, o: [12, 6] }, "line"],
    ["path", { d: "M12 12h-3" }, { r: "growX", d: 0.15, o: [12, 12] }, "line"],
    ["path", { d: "M12 18h-3" }, { r: "growX", d: 0.25, o: [12, 18] }, "line"],
    ["path", { d: "M12 15h-2", fill: "none" }, { r: "growX", d: 0.2, o: [12, 15] }],
    ["path", { d: "M11.5 15L10 15" }, { r: "growX", d: 0.2, o: [12, 15] }, "cut"],
    ["path", { d: "M21 3h-4", fill: "none" }, { r: "pop", d: 0.3, o: [19, 3] }],
    ["path", { d: "M19 3v18", fill: "none" }, { r: "grow", o: [19, 12] }],
    ["path", { d: "M21 21h-4", fill: "none" }, { r: "pop", d: 0.3, o: [19, 21] }],
  ],
});
