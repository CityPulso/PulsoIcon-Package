import { icon } from "../icon.js";

// Drawn after Simple Icons "langgraph" (CC0-1.0). LangGraph is a trademark of its owner.

export const BrandLanggraph = icon("BrandLanggraph", "brand-langgraph", {
  nodes: [
    ["path", { d: "M9.5 9.5H3.5a6 6 0 0 1 6-6z" }, { r: "slide", x: -1, y: -1, a: 1, o: [6, 6] }],
    ["path", { d: "M14.5 9.5v-6a6 6 0 0 1 6 6z" }, { r: "slide", x: 1, y: -1, a: 1, o: [18, 6] }],
    ["path", { d: "M14.5 14.5h6a6 6 0 0 1-6 6z" }, { r: "slide", x: 1, y: 1, a: 1, o: [18, 18] }],
    ["path", { d: "M9.5 14.5v6a6 6 0 0 1-6-6z" }, { r: "slide", x: -1, y: 1, a: 1, o: [6, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8.38 4.63L8.5 4.63L8.5 8.5L4.63 8.5L4.88 7.63L5.5 6.5L6.88 5.25Z" }, { r: "slide", x: -1, y: -1, a: 1, o: [6, 6] }],
    ["path", { d: "M15.5 4.63L16.38 4.88L17.5 5.5L18.75 6.88L19.38 8.5L15.5 8.5Z" }, { r: "slide", x: 1, y: -1, a: 1, o: [18, 6] }],
    ["path", { d: "M4.63 15.5L8.5 15.5L8.5 19.38L7.63 19.13L6.5 18.5L5.25 17.13Z" }, { r: "slide", x: -1, y: 1, a: 1, o: [6, 18] }],
    ["path", { d: "M15.5 15.5L19.38 15.5L19.38 15.63L18.75 17.13L17.5 18.5L16.38 19.13L15.5 19.38Z" }, { r: "slide", x: 1, y: 1, a: 1, o: [18, 18] }],
    ["path", { d: "M9.5 9.5H3.5a6 6 0 0 1 6-6z", fill: "none" }, { r: "slide", x: -1, y: -1, a: 1, o: [6, 6] }],
    ["path", { d: "M14.5 9.5v-6a6 6 0 0 1 6 6z", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1, o: [18, 6] }],
    ["path", { d: "M14.5 14.5h6a6 6 0 0 1-6 6z", fill: "none" }, { r: "slide", x: 1, y: 1, a: 1, o: [18, 18] }],
    ["path", { d: "M9.5 14.5v6a6 6 0 0 1-6-6z", fill: "none" }, { r: "slide", x: -1, y: 1, a: 1, o: [6, 18] }],
  ],
});
