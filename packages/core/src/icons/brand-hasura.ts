import { icon } from "../icon.js";

// Drawn after Simple Icons "hasura" (CC0-1.0). Hasura is a trademark of its owner.

export const BrandHasura = icon("BrandHasura", "brand-hasura", {
  nodes: [
    ["path", { d: "M6.2 7.6A8 8 0 1 0 17.8 7.6" }, { r: "press", a: 0.04, o: [12, 13] }],
    ["path", { d: "M6.2 7.6 4 2.5l4.5 3" }, { r: "wobble", a: 8, o: [6, 6] }],
    ["path", { d: "M17.8 7.6 20 2.5l-4.5 3" }, { r: "wobble", a: -8, o: [18, 6] }],
    ["path", { d: "M15.5 5.5a8 8 0 0 0-7 0" }, { r: "press", a: 0.04, o: [12, 13] }],
    ["path", { d: "M10 9.5l4.5 7.5" }, { r: "pop", d: 0.15, o: [12, 13] }],
    ["path", { d: "M12.2 13.2 9.5 17" }, { r: "pop", d: 0.15, o: [12, 13] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.38 5.25L7.13 5.88L8.25 6.5L8.88 6.5L9.88 6L10.88 5.88L11 5.75L13 5.75L13.13 5.88L14.13 6L15.13 6.5L15.75 6.5L16.88 5.88L17.63 5.25L17.38 6.13L16.75 7.38L16.75 7.88L17.25 8.63L17.25 8.88L17.75 9.63L17.75 9.88L18.25 10.63L18.5 11.38L18.88 11.88L18.75 12.13L18.75 13L18.63 13.13L18.5 15.13L18.38 15.25L18.38 15.88L15.88 18.88L13.5 19.63L13.13 19.63L12.25 20L11.25 19.88L10.88 19.63L10.5 19.63L8.13 18.88L5.63 15.88L5.5 14.25L5.38 14.13L5.38 13.13L5.25 13L5.25 12.13L5.13 11.88L5.5 11.38L5.63 10.88L6 10.38L6.25 9.63L6.5 9.38L6.75 8.63L7.25 7.88L7.25 7.38L6.63 6.13Z",
      },
      { r: "press", a: 0.04, o: [12, 13] },
    ],
    ["path", { d: "M6.2 7.6A8 8 0 1 0 17.8 7.6", fill: "none" }, { r: "press", a: 0.04, o: [12, 13] }],
    ["path", { d: "M6.2 7.6 4 2.5l4.5 3", fill: "none" }, { r: "wobble", a: 8, o: [6, 6] }],
    ["path", { d: "M17.8 7.6 20 2.5l-4.5 3", fill: "none" }, { r: "wobble", a: -8, o: [18, 6] }],
    ["path", { d: "M15.5 5.5a8 8 0 0 0-7 0", fill: "none" }, { r: "press", a: 0.04, o: [12, 13] }],
    ["path", { d: "M10 9.5l4.5 7.5" }, { r: "pop", d: 0.15, o: [12, 13] }, "cut"],
    ["path", { d: "M12.2 13.2 9.5 17" }, { r: "pop", d: 0.15, o: [12, 13] }, "cut"],
  ],
});
