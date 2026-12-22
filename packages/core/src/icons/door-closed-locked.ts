import { icon } from "../icon.js";

export const DoorClosedLocked = icon("DoorClosedLocked", "door-closed-locked", {
  nodes: [
    ["path", { d: "M19 8V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M2 21h8" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M20 16v-2a2 2 0 00-4 0v2" }, { r: "lift", d: 0.05, o: [18, 14] }],
    ["path", { d: "M9 12h.01" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["rect", { x: "14", y: "16", width: "8", height: "5", rx: "1" }, { r: "shake", d: 0.2, a: 1, o: [18, 18.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18 13L18.75 13.38L19 14L19 15L17 15L17 14L17.13 13.63L17.38 13.25Z" }, { r: "lift", d: 0.05, o: [18, 14] }],
    ["path", { d: "M15 17L21 17L21 20L15 20Z" }, { r: "shake", d: 0.2, a: 1, o: [18, 18.5] }],
    ["path", { d: "M19 8V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16", fill: "none" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M2 21h8", fill: "none" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["path", { d: "M20 16v-2a2 2 0 00-4 0v2", fill: "none" }, { r: "lift", d: 0.05, o: [18, 14] }],
    ["path", { d: "M9 12h.01", fill: "none" }, { r: "press", a: 0.03, o: [12, 21] }],
    ["rect", { x: "14", y: "16", width: "8", height: "5", rx: "1", fill: "none" }, { r: "shake", d: 0.2, a: 1, o: [18, 18.5] }],
    ["path", { d: "M16 16L20 16" }, { r: "shake", d: 0.2, a: 1, o: [18, 18.5] }, "cut"],
  ],
});
