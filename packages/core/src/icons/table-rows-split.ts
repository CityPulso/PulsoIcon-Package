import { icon } from "../icon.js";

export const TableRowsSplit = icon("TableRowsSplit", "table-rows-split", {
  nodes: [
    ["path", { d: "M14 10h2" }, { r: "fade", d: 0.13, o: [12, 10] }],
    ["path", { d: "M15 22v-8" }, { r: "slide", y: 1, a: 1, o: [12, 18] }],
    ["path", { d: "M15 2v4" }, { r: "slide", y: -1, a: 1, o: [12, 4] }],
    ["path", { d: "M2 10h2" }, { r: "fade", d: 0.05, o: [12, 10] }],
    ["path", { d: "M20 10h2" }, { r: "fade", d: 0.17, o: [12, 10] }],
    ["path", { d: "M3 19h18" }, { r: "slide", y: 1, a: 1, o: [12, 18] }],
    ["path", { d: "M3 22v-6a2 2 135 0 1 2-2h14a2 2 45 0 1 2 2v6" }, { r: "slide", y: 1, a: 1, o: [12, 18] }],
    ["path", { d: "M3 2v2a2 2 45 0 0 2 2h14a2 2 135 0 0 2-2V2" }, { r: "slide", y: -1, a: 1, o: [12, 4] }],
    ["path", { d: "M8 10h2" }, { r: "fade", d: 0.09, o: [12, 10] }],
    ["path", { d: "M9 22v-8" }, { r: "slide", y: 1, a: 1, o: [12, 18] }],
    ["path", { d: "M9 2v4" }, { r: "slide", y: -1, a: 1, o: [12, 4] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.88 15L8 15L8 18L4 18L4 15.88L4.13 15.5L4.5 15.13Z" }, { r: "slide", y: 1, a: 1, o: [12, 18] }],
    ["path", { d: "M10 15L14 15L14 18L10 18Z" }, { r: "slide", y: 1, a: 1, o: [12, 18] }],
    ["path", { d: "M16 15L19.13 15L19.5 15.13L19.88 15.5L20 15.88L20 18L16 18Z" }, { r: "slide", y: 1, a: 1, o: [12, 18] }],
    ["path", { d: "M14 10h2", fill: "none" }, { r: "fade", d: 0.13, o: [12, 10] }],
    ["path", { d: "M15 22v-8" }, { r: "slide", y: 1, a: 1, o: [12, 18] }, "line"],
    ["path", { d: "M15 2v4", fill: "none" }, { r: "slide", y: -1, a: 1, o: [12, 4] }],
    ["path", { d: "M2 10h2", fill: "none" }, { r: "fade", d: 0.05, o: [12, 10] }],
    ["path", { d: "M20 10h2", fill: "none" }, { r: "fade", d: 0.17, o: [12, 10] }],
    ["path", { d: "M3 19h18", fill: "none" }, { r: "slide", y: 1, a: 1, o: [12, 18] }],
    ["path", { d: "M3 22v-6a2 2 135 0 1 2-2h14a2 2 45 0 1 2 2v6", fill: "none" }, { r: "slide", y: 1, a: 1, o: [12, 18] }],
    ["path", { d: "M3 2v2a2 2 45 0 0 2 2h14a2 2 135 0 0 2-2V2", fill: "none" }, { r: "slide", y: -1, a: 1, o: [12, 4] }],
    ["path", { d: "M8 10h2", fill: "none" }, { r: "fade", d: 0.09, o: [12, 10] }],
    ["path", { d: "M9 22v-8" }, { r: "slide", y: 1, a: 1, o: [12, 18] }, "line"],
    ["path", { d: "M9 2v4", fill: "none" }, { r: "slide", y: -1, a: 1, o: [12, 4] }],
  ],
});
