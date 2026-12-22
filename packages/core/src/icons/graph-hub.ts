import { icon } from "../icon.js";

export const GraphHub = icon("GraphHub", "graph-hub", {
  nodes: [
    ["circle", { cx: "12", cy: "7", r: "4" }, { r: "pop", o: [12, 7] }],
    ["circle", { cx: "4", cy: "19", r: "2" }, { r: "pop", d: 0.25, o: [4, 19] }],
    ["circle", { cx: "12", cy: "19", r: "2" }, { r: "pop", d: 0.31, o: [12, 19] }],
    ["circle", { cx: "20", cy: "19", r: "2" }, { r: "pop", d: 0.37, o: [20, 19] }],
    ["path", { d: "M8 7a4 4 0 0 0-4 4v6" }, { r: "draw", d: 0.1, o: [12, 12] }],
    ["path", { d: "M12 11v6" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M16 7a4 4 0 0 1 4 4v6" }, { r: "draw", d: 0.2, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4L12.13 4.13L13.13 4.25L14.13 4.88L14.75 5.88L14.88 6.88L15 7L14.88 7.13L14.75 8.13L14.13 9.13L13.13 9.75L12.13 9.88L12 10L11.88 9.88L10.88 9.75L9.88 9.13L9.25 8.13L9.13 7.13L9 7L9.13 6.88L9.25 5.88L9.88 4.88L10.88 4.25L11.88 4.13Z",
      },
      { r: "pop", o: [12, 7] },
    ],
    ["circle", { cx: "12", cy: "7", r: "4", fill: "none" }, { r: "pop", o: [12, 7] }],
    ["path", { d: "M16 7L15.91 7.44" }, { r: "pop", o: [12, 7] }, "cut"],
    ["path", { d: "M12.22 10.96L11.78 10.96" }, { r: "pop", o: [12, 7] }, "cut"],
    ["path", { d: "M8.09 7.44L8 7" }, { r: "pop", o: [12, 7] }, "cut"],
    ["circle", { cx: "4", cy: "19", r: "2", fill: "none" }, { r: "pop", d: 0.25, o: [4, 19] }],
    ["circle", { cx: "12", cy: "19", r: "2", fill: "none" }, { r: "pop", d: 0.31, o: [12, 19] }],
    ["circle", { cx: "20", cy: "19", r: "2", fill: "none" }, { r: "pop", d: 0.37, o: [20, 19] }],
    ["path", { d: "M8 7a4 4 0 0 0-4 4v6" }, { r: "draw", d: 0.1, o: [12, 12] }, "line"],
    ["path", { d: "M12 11v6" }, { r: "draw", d: 0.15, o: [12, 12] }, "line"],
    ["path", { d: "M16 7a4 4 0 0 1 4 4v6" }, { r: "draw", d: 0.2, o: [12, 12] }, "line"],
  ],
});
