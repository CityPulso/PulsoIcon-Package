import { icon } from "../icon.js";

// Drawn after Simple Icons "moleculer" (CC0-1.0). Moleculer is a trademark of its owner.
export const BrandMoleculer = icon("BrandMoleculer", "brand-moleculer", {
  nodes: [
    ["circle", { cx: "11", cy: "13.5", r: "2.5" }, { r: "pulse", o: [11, 13.5] }],
    ["circle", { cx: "15", cy: "4.5", r: "1.5" }, { r: "pop", d: 0.05, o: [15, 4.5] }],
    ["circle", { cx: "4.5", cy: "13", r: "1.5" }, { r: "pop", d: 0.1, o: [4.5, 13] }],
    ["circle", { cx: "18", cy: "18.5", r: "3" }, { r: "pop", d: 0.15, o: [18, 18.5] }],
    ["path", { d: "M12 11.2 14.4 6M8.5 13.4H6M12.9 15.3l2.8 1.6" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M11 12L12 12.38L12.5 13.5L12.13 14.5L11 15L10 14.63L9.5 13.5L9.88 12.5Z" }, { r: "pulse", o: [11, 13.5] }],
    [
      "path",
      {
        d: "M18 16.5L19.13 16.88L19.63 17.38L20 18.5L19.63 19.63L19.13 20.13L18 20.5L16.88 20.13L16.38 19.63L16 18.5L16.13 18.38L16.13 17.88L16.63 17.38L16.75 17L17.38 16.63L17.88 16.63Z",
      },
      { r: "pop", d: 0.15, o: [18, 18.5] },
    ],
    ["circle", { cx: "11", cy: "13.5", r: "2.5", fill: "none" }, { r: "pulse", o: [11, 13.5] }],
    ["circle", { cx: "15", cy: "4.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.05, o: [15, 4.5] }],
    ["circle", { cx: "4.5", cy: "13", r: "1.5", fill: "none" }, { r: "pop", d: 0.1, o: [4.5, 13] }],
    ["circle", { cx: "18", cy: "18.5", r: "3", fill: "none" }, { r: "pop", d: 0.15, o: [18, 18.5] }],
    ["path", { d: "M12 11.2 14.4 6M8.5 13.4H6M12.9 15.3l2.8 1.6", fill: "none" }],
  ],
});
