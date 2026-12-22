import { icon } from "../icon.js";

export const DoorClosedPackage = icon("DoorClosedPackage", "door-closed-package", {
  nodes: [
    ["path", { d: "M18 13v3" }, { r: "drop", d: 0.1, a: 3, o: [18, 17] }],
    ["path", { d: "M19 9V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M2 21h8" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M9 12h.01" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["rect", { x: "14", y: "13", width: "8", height: "8", rx: "1" }, { r: "drop", d: 0.1, a: 3, o: [18, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M15 14L17 14L17 16.25L17.75 17L18.5 16.88L19 16.25L19 14L21 14L21 20L15 20Z" }, { r: "drop", d: 0.1, a: 3, o: [18, 17] }],
    ["path", { d: "M18 13v3" }, { r: "drop", d: 0.1, a: 3, o: [18, 17] }, "line"],
    ["path", { d: "M19 9V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16", fill: "none" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M2 21h8", fill: "none" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M9 12h.01", fill: "none" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["rect", { x: "14", y: "13", width: "8", height: "8", rx: "1", fill: "none" }, { r: "drop", d: 0.1, a: 3, o: [18, 17] }],
  ],
});
