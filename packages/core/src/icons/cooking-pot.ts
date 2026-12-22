import { icon } from "../icon.js";

export const CookingPot = icon("CookingPot", "cooking-pot", {
  nodes: [
    ["path", { d: "M2 12h20" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "m4 8 16-4" }, { r: "lift", d: 0.05, o: [12, 6] }],
    ["path", { d: "m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" }, { r: "float", d: 0.1, a: 1, o: [11.514, 4.39] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 3L12.75 3.13L13.13 3.5L13.5 4.63L9.63 5.5L9.38 4.75L9.5 4L10.13 3.5L11.5 3.25Z" }, { r: "float", d: 0.1, a: 1, o: [11.514, 4.39] }],
    ["path", { d: "M5 13L19 13L19 20.13L18.88 20.5L18.5 20.88L18.13 21L5.88 21L5.5 20.88L5.13 20.5L5 20.13Z" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M2 12h20", fill: "none" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8", fill: "none" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "m4 8 16-4", fill: "none" }, { r: "lift", d: 0.05, o: [12, 6] }],
    ["path", { d: "m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8", fill: "none" }, { r: "float", d: 0.1, a: 1, o: [11.514, 4.39] }],
  ],
});
