import { icon } from "../icon.js";

export const HeadHeart = icon("HeadHeart", "head-heart", {
  nodes: [
    ["path", { d: "M16 21v-4.6A7.5 7.5 0 1 0 4.6 11.3L3.3 14H5v3a2 2 0 0 0 2 2h2v2" }, { r: "press", a: 0.03, o: [12, 14] }],
    ["path", { d: "M11.5 12.5l-2.6-2.6a1.6 1.6 0 0 1 2.6-1.9 1.6 1.6 0 0 1 2.6 1.9z" }, { r: "beat", a: 0.25, o: [11.5, 10] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 8.38L10.38 8.38L11.25 9L11.75 9L12.38 8.5L13 8.38L13.38 8.75L13.38 9.13L11.5 11.13L9.75 9.38L9.63 8.75Z" }, { r: "beat", a: 0.25, o: [11.5, 10] }],
    ["path", { d: "M16 21v-4.6A7.5 7.5 0 1 0 4.6 11.3L3.3 14H5v3a2 2 0 0 0 2 2h2v2", fill: "none" }, { r: "press", a: 0.03, o: [12, 14] }],
    ["path", { d: "M11.5 12.5l-2.6-2.6a1.6 1.6 0 0 1 2.6-1.9 1.6 1.6 0 0 1 2.6 1.9z", fill: "none" }, { r: "beat", a: 0.25, o: [11.5, 10] }],
  ],
});
