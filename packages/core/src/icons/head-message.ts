import { icon } from "../icon.js";

export const HeadMessage = icon("HeadMessage", "head-message", {
  nodes: [
    ["path", { d: "M16 21v-4.6A7.5 7.5 0 1 0 4.6 11.3L3.3 14H5v3a2 2 0 0 0 2 2h2v2" }, { r: "press", a: 0.03, o: [12, 14] }],
    ["path", { d: "M10.044 12 A3.24 3.24 0 1 0 8.64 10.596 L7.92 12.72 Z" }, { r: "pop", d: 0.1, o: [12, 9] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.38 7L11.88 7L13.13 7.63L13.13 7.88L13.63 8.75L13.63 9.25L13.25 10.38L12 11.25L11.75 11.13L10.88 11.13L10.75 11L9.63 11L9.63 9.75L9.5 9.63L9.5 8.75L9.38 8.63L10.25 7.38L11 7.25Z",
      },
      { r: "pop", d: 0.1, o: [12, 9] },
    ],
    ["path", { d: "M16 21v-4.6A7.5 7.5 0 1 0 4.6 11.3L3.3 14H5v3a2 2 0 0 0 2 2h2v2", fill: "none" }, { r: "press", a: 0.03, o: [12, 14] }],
    ["path", { d: "M10.044 12 A3.24 3.24 0 1 0 8.64 10.596 L7.92 12.72 Z", fill: "none" }, { r: "pop", d: 0.1, o: [12, 9] }],
  ],
});
