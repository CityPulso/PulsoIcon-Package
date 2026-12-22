import { icon } from "../icon.js";

export const Necklace = icon("Necklace", "necklace", {
  nodes: [
    ["path", { d: "M4 3a8 9 0 0 0 16 0" }, { r: "swing", a: 6, o: [12, 3] }],
    ["path", { d: "m12 12 3 4-3 5-3-5z" }, { r: "swing", a: 6, o: [12, 3] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 13.63L13.75 16L12 19.13L10.25 16.13Z" }, { r: "swing", a: 6, o: [12, 3] }],
    ["path", { d: "M4 3a8 9 0 0 0 16 0", fill: "none" }, { r: "swing", a: 6, o: [12, 3] }],
    ["path", { d: "m12 12 3 4-3 5-3-5z", fill: "none" }, { r: "swing", a: 6, o: [12, 3] }],
  ],
});
