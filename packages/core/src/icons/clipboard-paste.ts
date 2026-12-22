import { icon } from "../icon.js";

export const ClipboardPaste = icon("ClipboardPaste", "clipboard-paste", {
  nodes: [
    ["path", { d: "M11 14h10" }, { r: "bounce", d: 0.1, x: 1, a: 2, o: [16, 14] }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v1.344" }, { r: "press", a: 0.04, o: [12, 13] }],
    ["path", { d: "m17 18 4-4-4-4" }, { r: "bounce", d: 0.1, x: 1, a: 2, o: [16, 14] }],
    ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113" }, { r: "press", a: 0.04, o: [12, 13] }],
    ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1" }, { r: "lift", o: [12, 4] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 3L15 3L15 5L9 5Z" }, { r: "lift", o: [12, 4] }],
    ["path", { d: "M11 14h10", fill: "none" }, { r: "bounce", d: 0.1, x: 1, a: 2, o: [16, 14] }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v1.344" }, { r: "press", a: 0.04, o: [12, 13] }, "line"],
    ["path", { d: "m17 18 4-4-4-4", fill: "none" }, { r: "bounce", d: 0.1, x: 1, a: 2, o: [16, 14] }],
    ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113" }, { r: "press", a: 0.04, o: [12, 13] }, "line"],
    ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1", fill: "none" }, { r: "lift", o: [12, 4] }],
  ],
});
