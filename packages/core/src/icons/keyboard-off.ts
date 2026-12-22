import { icon } from "../icon.js";

export const KeyboardOff = icon("KeyboardOff", "keyboard-off", {
  nodes: [
    ["path", { d: "M 20 4 A2 2 0 0 1 22 6" }, { r: "fade", o: [12, 12] }],
    ["path", { d: "M 22 6 L 22 16.41" }, { r: "fade", d: 0.03, o: [12, 12] }],
    ["path", { d: "M 7 16 L 16 16" }, { r: "fade", d: 0.06, o: [12, 12] }],
    ["path", { d: "M 9.69 4 L 20 4" }, { r: "fade", d: 0.09, o: [12, 12] }],
    ["path", { d: "M14 8h.01" }, { r: "fade", d: 0.12, o: [12, 12] }],
    ["path", { d: "M18 8h.01" }, { r: "fade", d: 0.15, o: [12, 12] }],
    ["path", { d: "m2 2 20 20" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2" }, { r: "fade", d: 0.18, o: [12, 12] }],
    ["path", { d: "M6 8h.01" }, { r: "fade", d: 0.21, o: [12, 12] }],
    ["path", { d: "M8 12h.01" }, { r: "fade", d: 0.24, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M3.5 5.13L3.75 5.13L5.63 7L5 7.75L5 8.25L5.5 8.88L6.25 9L7 8.38L13.63 15L6.75 15L6 15.75L6 16.25L6.5 16.88L6.75 17L15.63 17L17.63 19L3.88 19L3.5 18.88L3.13 18.5L3 18.13L3 5.88L3.13 5.5Z",
      },
      { r: "fade", d: 0.18, o: [12, 12] },
    ],
    ["path", { d: "M 20 4 A2 2 0 0 1 22 6", fill: "none" }, { r: "fade", o: [12, 12] }],
    ["path", { d: "M 22 6 L 22 16.41", fill: "none" }, { r: "fade", d: 0.03, o: [12, 12] }],
    ["path", { d: "M 7 16 L 16 16" }, { r: "fade", d: 0.06, o: [12, 12] }, "cut"],
    ["path", { d: "M 9.69 4 L 20 4", fill: "none" }, { r: "fade", d: 0.09, o: [12, 12] }],
    ["path", { d: "M14 8h.01", fill: "none" }, { r: "fade", d: 0.12, o: [12, 12] }],
    ["path", { d: "M18 8h.01", fill: "none" }, { r: "fade", d: 0.15, o: [12, 12] }],
    ["path", { d: "m2 2 20 20", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2", fill: "none" }, { r: "fade", d: 0.18, o: [12, 12] }],
    ["path", { d: "M6 8h.01" }, { r: "fade", d: 0.21, o: [12, 12] }, "cut"],
    ["path", { d: "M8 12h.01" }, { r: "fade", d: 0.24, o: [12, 12] }, "cut"],
  ],
});
