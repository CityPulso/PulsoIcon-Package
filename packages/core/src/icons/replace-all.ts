import { icon } from "../icon.js";

export const ReplaceAll = icon("ReplaceAll", "replace-all", {
  nodes: [
    ["path", { d: "M14 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" }, { r: "stamp", d: 0.1, o: [14.5, 17.5] }],
    ["path", { d: "M14 4a1 1 0 0 1 1-1" }, { r: "fade", d: 0.15, o: [17.5, 6.5] }],
    ["path", { d: "M15 10a1 1 0 0 1-1-1" }, { r: "fade", d: 0.18, o: [17.5, 6.5] }],
    ["path", { d: "M19 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" }, { r: "stamp", d: 0.16, o: [19.5, 17.5] }],
    ["path", { d: "M21 4a1 1 0 0 0-1-1" }, { r: "fade", d: 0.21, o: [17.5, 6.5] }],
    ["path", { d: "M21 9a1 1 0 0 1-1 1" }, { r: "fade", d: 0.24, o: [17.5, 6.5] }],
    ["path", { d: "m3 7 3 3 3-3" }, { r: "spin", a: -180, o: [8, 6.5] }],
    ["path", { d: "M6 10V5a2 2 0 0 1 2-2h2" }, { r: "spin", a: -180, o: [8, 6.5] }],
    ["rect", { x: "3", y: "14", width: "7", height: "7", rx: "1" }, { r: "pop", d: 0.05, o: [6.5, 17.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 15L9 15L9 20L4 20Z" }, { r: "pop", d: 0.05, o: [6.5, 17.5] }],
    ["path", { d: "M14 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1", fill: "none" }, { r: "stamp", d: 0.1, o: [14.5, 17.5] }],
    ["path", { d: "M14 4a1 1 0 0 1 1-1", fill: "none" }, { r: "fade", d: 0.15, o: [17.5, 6.5] }],
    ["path", { d: "M15 10a1 1 0 0 1-1-1", fill: "none" }, { r: "fade", d: 0.18, o: [17.5, 6.5] }],
    ["path", { d: "M19 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1", fill: "none" }, { r: "stamp", d: 0.16, o: [19.5, 17.5] }],
    ["path", { d: "M21 4a1 1 0 0 0-1-1", fill: "none" }, { r: "fade", d: 0.21, o: [17.5, 6.5] }],
    ["path", { d: "M21 9a1 1 0 0 1-1 1", fill: "none" }, { r: "fade", d: 0.24, o: [17.5, 6.5] }],
    ["path", { d: "m3 7 3 3 3-3", fill: "none" }, { r: "spin", a: -180, o: [8, 6.5] }],
    ["path", { d: "M6 10V5a2 2 0 0 1 2-2h2", fill: "none" }, { r: "spin", a: -180, o: [8, 6.5] }],
    ["rect", { x: "3", y: "14", width: "7", height: "7", rx: "1", fill: "none" }, { r: "pop", d: 0.05, o: [6.5, 17.5] }],
  ],
});
