import { icon } from "../icon.js";

export const Clipboard = icon("Clipboard", "clipboard", {
  nodes: [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }, { r: "lift", o: [12, 4] }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 3L15 3L15 5L9 5Z" }, { r: "lift", o: [12, 4] }],
    [
      "path",
      {
        d: "M5.88 5L7 5L7 6.25L7.75 7L16.25 7L17 6.25L17 5L18.13 5L18.5 5.13L18.88 5.5L19 5.88L19 20.13L18.88 20.5L18.5 20.88L18.13 21L5.88 21L5.5 20.88L5.13 20.5L5 20.13L5 5.88L5.13 5.5L5.5 5.13Z",
      },
      { r: "press", d: 0.05, a: 0.04, o: [12, 22] },
    ],
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", fill: "none" }, { r: "lift", o: [12, 4] }],
    ["path", { d: "M16 4L16 6L8 6L8 4" }, { r: "lift", o: [12, 4] }, "cut"],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
  ],
});
