import { icon } from "../icon.js";

export const Closet = icon("Closet", "closet", {
  nodes: [
    ["path", { d: "M12 3H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h6z" }, { r: "open", o: [8, 11.5] }],
    ["path", { d: "M12 3h6a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-6z" }, { r: "open", d: 0.08, o: [16, 11.5] }],
    ["path", { d: "M10 10v3" }, { r: "open", o: [8, 11.5] }],
    ["path", { d: "M14 10v3" }, { r: "open", d: 0.08, o: [16, 11.5] }],
    ["path", { d: "M6 20v2M18 20v2" }, { r: "fade", o: [12, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.88 4L11 4L11 19L5.88 19L5.5 18.88L5.13 18.5L5 18.13L5 4.88L5.13 4.5L5.5 4.13Z" }, { r: "open", o: [8, 11.5] }],
    ["path", { d: "M13 4L18.13 4L18.5 4.13L18.88 4.5L19 4.88L19 18.13L18.88 18.5L18.5 18.88L18.13 19L13 19Z" }, { r: "open", d: 0.08, o: [16, 11.5] }],
    ["path", { d: "M12 3H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h6z", fill: "none" }, { r: "open", o: [8, 11.5] }],
    ["path", { d: "M12 19.5L12 13" }, { r: "open", o: [8, 11.5] }, "cut"],
    ["path", { d: "M12 10L12 3.5" }, { r: "open", o: [8, 11.5] }, "cut"],
    ["path", { d: "M12 3h6a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-6z", fill: "none" }, { r: "open", d: 0.08, o: [16, 11.5] }],
    ["path", { d: "M12 19.5L12 13" }, { r: "open", d: 0.08, o: [16, 11.5] }, "cut"],
    ["path", { d: "M12 10L12 3.5" }, { r: "open", d: 0.08, o: [16, 11.5] }, "cut"],
    ["path", { d: "M10 10v3" }, { r: "open", o: [8, 11.5] }, "cut"],
    ["path", { d: "M14 10v3" }, { r: "open", d: 0.08, o: [16, 11.5] }, "cut"],
    ["path", { d: "M6 20v2M18 20v2", fill: "none" }, { r: "fade", o: [12, 21] }],
  ],
});
