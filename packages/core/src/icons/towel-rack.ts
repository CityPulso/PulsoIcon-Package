import { icon } from "../icon.js";

export const TowelRack = icon("TowelRack", "towel-rack", {
  nodes: [
    ["path", { d: "M22 7h-2" }, { r: "fade", o: [12, 7] }],
    ["path", { d: "M6.5 3h11A2.5 2.5 0 0 1 20 5.5V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V5.5a1 1 0 0 0-5 0V17a1 1 0 0 0 1 1h4" }, { r: "swing", a: 6, o: [12, 3] }],
    ["path", { d: "M9 7H2" }, { r: "fade", o: [12, 7] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.63 4L17.75 4L18.38 4.25L18.75 4.63L19 5.25L19 20L10 20L10 5L9.88 4.88L9.88 4.38Z" }, { r: "swing", a: 6, o: [12, 3] }],
    ["path", { d: "M5 8L8 8L8 17L5 17Z" }, { r: "swing", a: 6, o: [12, 3] }],
    ["path", { d: "M22 7h-2", fill: "none" }, { r: "fade", o: [12, 7] }],
    ["path", { d: "M6.5 3h11A2.5 2.5 0 0 1 20 5.5V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V5.5a1 1 0 0 0-5 0V17a1 1 0 0 0 1 1h4", fill: "none" }, { r: "swing", a: 6, o: [12, 3] }],
    ["path", { d: "M9 18L9 7" }, { r: "swing", a: 6, o: [12, 3] }, "cut"],
    ["path", { d: "M9 7H2", fill: "none" }, { r: "fade", o: [12, 7] }],
  ],
});
