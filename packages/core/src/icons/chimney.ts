import { icon } from "../icon.js";

export const Chimney = icon("Chimney", "chimney", {
  nodes: [
    ["path", { d: "M2 15 12 7l10 8" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M15 9.4V4.5h3v7.3" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M4 13.4V21h16v-7.6" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M15.5 2.5c.7 0 .7-1 1.5-1s.8 1 1.5 1" }, { r: "rise", a: 2, d: 0.1, o: [17, 2] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 8.25L13.88 9.88L15 10.63L15.63 11.25L19 13.88L19 20L5 20L5 13.88L8.38 11.25L9 10.63L10.13 9.88Z" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M2 15 12 7l10 8", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M14.12 8.69L14.69 9.15" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M17.19 11.15L17.58 11.46" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M15 9.4V4.5h3v7.3", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M4 13.4V21h16v-7.6", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M4 14.14L4 14.87" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M20 14.87L20 14.14" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M15.5 2.5c.7 0 .7-1 1.5-1s.8 1 1.5 1", fill: "none" }, { r: "rise", a: 2, d: 0.1, o: [17, 2] }],
  ],
});
