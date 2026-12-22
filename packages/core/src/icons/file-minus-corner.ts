import { icon } from "../icon.js";

export const FileMinusCorner = icon("FileMinusCorner", "file-minus-corner", {
  nodes: [
    ["path", { d: "M20 14V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M14 18h6" }, { r: "growX", d: 0.1, o: [17, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.88 3L13 3L13 7.5L13.38 8.25L13.75 8.63L14.5 9L19 9L19 14.25L19.63 14.88L13 14.88L11.88 15.25L11.25 15.88L10.88 17L10.88 19L11 19.13L11 19.63L11.25 20.13L11.88 20.75L12.38 21L12.88 21L5.88 21L5.5 20.88L5.13 20.5L5 20.13L5 3.88L5.13 3.5L5.5 3.13Z",
      },
      { r: "press", a: 0.04, o: [12, 22] },
    ],
    ["path", { d: "M15 3.38L18.63 7L15 7Z" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M20 14V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12", fill: "none" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }, { r: "press", a: 0.04, o: [12, 22] }, "cut"],
    ["path", { d: "M14 18h6", fill: "none" }, { r: "growX", d: 0.1, o: [17, 18] }],
  ],
});
