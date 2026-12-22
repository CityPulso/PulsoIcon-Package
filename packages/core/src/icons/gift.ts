import { icon } from "../icon.js";

export const Gift = icon("Gift", "gift", {
  nodes: [
    ["path", { d: "M12 7v14" }, { r: "press", d: 0.1, a: 0.05, o: [12, 21] }],
    ["path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" }, { r: "press", d: 0.1, a: 0.05, o: [12, 21] }],
    ["path", { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" }, { r: "lift", o: [12, 4.5] }],
    ["rect", { x: "3", y: "7", width: "18", height: "4", rx: "1" }, { r: "lift", d: 0.05, o: [12, 9] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7.5 3L8.25 3.13L9.25 3.75L10.13 4.88L10.63 6L7.5 6L6.5 5.63L6 4.5L6.13 4.38L6.13 4L6.5 3.38Z" }, { r: "lift", o: [12, 4.5] }],
    ["path", { d: "M16.25 3L17 3.13L17.63 3.5L18 4.5L17.63 5.5L16.5 6L13.38 6L13.88 4.88L14.5 4L15.5 3.25Z" }, { r: "lift", o: [12, 4.5] }],
    ["path", { d: "M4 8L11 8L11 10L4 10Z" }, { r: "lift", d: 0.05, o: [12, 9] }],
    ["path", { d: "M13 8L20 8L20 10L13 10Z" }, { r: "lift", d: 0.05, o: [12, 9] }],
    ["path", { d: "M5 12L11 12L11 20L5.88 20L5.5 19.88L5.13 19.5L5 19.13Z" }, { r: "press", d: 0.1, a: 0.05, o: [12, 21] }],
    ["path", { d: "M13 12L19 12L19 19.13L18.88 19.5L18.5 19.88L18.13 20L13 20Z" }, { r: "press", d: 0.1, a: 0.05, o: [12, 21] }],
    ["path", { d: "M12 7v14" }, { r: "press", d: 0.1, a: 0.05, o: [12, 21] }, "cut"],
    ["path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8", fill: "none" }, { r: "press", d: 0.1, a: 0.05, o: [12, 21] }],
    ["path", { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5", fill: "none" }, { r: "lift", o: [12, 4.5] }],
    ["path", { d: "M7.5 7L6.54 6.81L5.73 6.27L5.6 6.07" }, { r: "lift", o: [12, 4.5] }, "cut"],
    ["path", { d: "M11.44 5.34L11.68 5.93" }, { r: "lift", o: [12, 4.5] }, "cut"],
    ["path", { d: "M12.32 5.93L12.56 5.34" }, { r: "lift", o: [12, 4.5] }, "cut"],
    ["path", { d: "M18.4 6.07L18.27 6.27L17.46 6.81L16.5 7" }, { r: "lift", o: [12, 4.5] }, "cut"],
    ["rect", { x: "3", y: "7", width: "18", height: "4", rx: "1", fill: "none" }, { r: "lift", d: 0.05, o: [12, 9] }],
    ["path", { d: "M5.25 7L11.75 7" }, { r: "lift", d: 0.05, o: [12, 9] }, "cut"],
    ["path", { d: "M12.25 7L18.75 7" }, { r: "lift", d: 0.05, o: [12, 9] }, "cut"],
    ["path", { d: "M20 11L12.25 11" }, { r: "lift", d: 0.05, o: [12, 9] }, "cut"],
    ["path", { d: "M11.75 11L4 11" }, { r: "lift", d: 0.05, o: [12, 9] }, "cut"],
  ],
});
