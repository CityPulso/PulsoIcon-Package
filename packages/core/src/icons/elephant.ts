import { icon } from "../icon.js";

export const Elephant = icon("Elephant", "elephant", {
  nodes: [
    ["path", { d: "M8 20v-3h7v3h4v-7a7 7 0 0 0-7-7H8a5 5 0 0 0-5 5v7.5a1.5 1.5 0 0 0 3 0V15" }, { r: "bounce", y: -1, a: 1, o: [12, 20] }],
    ["path", { d: "M8 20h-.01" }, { r: "bounce", y: -1, a: 1, o: [12, 20] }],
    ["path", { d: "M9 6.5c-1 2-1 5 .5 6.5H12c1-1.5 1-4.5 0-6.5" }, { r: "swing", d: 0.1, a: 12, o: [10.5, 7] }],
    ["path", { d: "M6 10h.01" }, { r: "blink", d: 0.2, o: [6, 10] }],
    ["path", { d: "M19 11.5c1.5 0 2 1 2 2.5" }, { r: "swing", d: 0.15, a: 20, o: [19, 11.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9.88 7L11.13 7L11.38 7.5L11.38 7.88L11.63 8.38L11.63 9.13L11.75 9.25L11.75 10.5L11.63 10.63L11.63 11.38L11.38 11.75L11.38 12L10 12L9.5 11L9.5 10.63L9.38 10.5L9.38 8.5Z",
      },
      { r: "swing", d: 0.1, a: 12, o: [10.5, 7] },
    ],
    ["path", { d: "M8 20v-3h7v3h4v-7a7 7 0 0 0-7-7H8a5 5 0 0 0-5 5v7.5a1.5 1.5 0 0 0 3 0V15", fill: "none" }, { r: "bounce", y: -1, a: 1, o: [12, 20] }],
    ["path", { d: "M8 20h-.01", fill: "none" }, { r: "bounce", y: -1, a: 1, o: [12, 20] }],
    ["path", { d: "M9 6.5c-1 2-1 5 .5 6.5H12c1-1.5 1-4.5 0-6.5", fill: "none" }, { r: "swing", d: 0.1, a: 12, o: [10.5, 7] }],
    ["path", { d: "M9 6.5L8.84 6.9" }, { r: "swing", d: 0.1, a: 12, o: [10.5, 7] }, "cut"],
    ["path", { d: "M12.16 6.9L12 6.5" }, { r: "swing", d: 0.1, a: 12, o: [10.5, 7] }, "cut"],
    ["path", { d: "M6 10h.01", fill: "none" }, { r: "blink", d: 0.2, o: [6, 10] }],
    ["path", { d: "M19 11.5c1.5 0 2 1 2 2.5", fill: "none" }, { r: "swing", d: 0.15, a: 20, o: [19, 11.5] }],
  ],
});
