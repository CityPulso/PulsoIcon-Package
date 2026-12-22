import { icon } from "../icon.js";

// Drawn after Simple Icons "radiofrance" (CC0-1.0). Radio France is a trademark of its owner.
export const BrandRadioFrance = icon("BrandRadioFrance", "brand-radio-france", {
  nodes: [
    ["path", { d: "M3 12a9 9 0 0 0 9 9v-4.5A4.5 4.5 0 0 1 7.5 12z" }, { r: "turn", a: -20, o: [12, 12] }],
    ["path", { d: "M12.5 2.5V13M12.5 5.5a3.75 3.75 0 0 1 0 7.5" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13.5 6.75L14.5 7.38L14.63 7.75L15 8.13L15.13 9.13L15.25 9.25L15.13 9.38L15 10.38L14.63 10.75L14.5 11.13L13.63 11.75L13.5 11.75Z" }, { r: "draw", d: 0.1 }],
    [
      "path",
      {
        d: "M4.13 13L6.63 13L6.75 13.88L7.63 15.38L8.63 16.38L9.38 16.88L10.5 17.38L11 17.38L11 19.88L10.5 19.88L9.63 19.5L8.88 19.38L8.38 19L7.88 18.88L6.88 18.13L5.88 17.13L5.13 16.13L5.13 15.88L4.63 15.13L4.5 14.38L4.25 14Z",
      },
      { r: "turn", a: -20, o: [12, 12] },
    ],
    ["path", { d: "M3 12a9 9 0 0 0 9 9v-4.5A4.5 4.5 0 0 1 7.5 12z", fill: "none" }, { r: "turn", a: -20, o: [12, 12] }],
    ["path", { d: "M12.5 2.5V13M12.5 5.5a3.75 3.75 0 0 1 0 7.5", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
