import { icon } from "../icon.js";

export const MonitorOff = icon("MonitorOff", "monitor-off", {
  nodes: [
    ["path", { d: "M12 17v4" }, { r: "fade", o: [9.5, 12.087] }],
    ["path", { d: "M17 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826" }, { r: "fade", o: [9.5, 12.087] }],
    ["path", { d: "m2 2 20 20" }, { r: "draw", d: 0.1, o: [12, 12] }],
    ["path", { d: "M8 21h8" }, { r: "fade", o: [9.5, 12.087] }],
    ["path", { d: "M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3.13 4.5L14.63 16L3.88 16L3.5 15.88L3.13 15.5L3 15.13L3 4.75Z" }, { r: "fade", o: [9.5, 12.087] }],
    ["path", { d: "M12 17v4" }, { r: "fade", o: [9.5, 12.087] }, "line"],
    ["path", { d: "M17 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826", fill: "none" }, { r: "fade", o: [9.5, 12.087] }],
    ["path", { d: "m2 2 20 20", fill: "none" }, { r: "draw", d: 0.1, o: [12, 12] }],
    ["path", { d: "M8 21h8", fill: "none" }, { r: "fade", o: [9.5, 12.087] }],
    ["path", { d: "M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042", fill: "none" }],
  ],
});
