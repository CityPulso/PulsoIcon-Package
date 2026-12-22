import { icon } from "../icon.js";

// Drawn after Simple Icons "perforce" (CC0-1.0). Perforce is a trademark of its owner.
export const BrandPerforce = icon("BrandPerforce", "brand-perforce", {
  nodes: [
    ["path", { d: "M8.5 5H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h.5L17.5 5h.5a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-2.5" }, { r: "draw", o: [12, 12] }],
    ["path", { d: "M12.5 9.5h2a1 1 0 0 1 .8 1.6l-2.6 3.8a1.5 1.5 0 0 1-1.2.6h-2a1 1 0 0 1-.8-1.6l2.6-3.8a1.5 1.5 0 0 1 1.2-.6z" }, { r: "turn", d: 0.2, a: 30, o: [12, 12] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M8.5 5H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h.5L17.5 5h.5a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-2.5", fill: "none" }, { r: "draw", o: [12, 12] }],
    [
      "path",
      { d: "M12.5 9.5h2a1 1 0 0 1 .8 1.6l-2.6 3.8a1.5 1.5 0 0 1-1.2.6h-2a1 1 0 0 1-.8-1.6l2.6-3.8a1.5 1.5 0 0 1 1.2-.6z", fill: "none" },
      { r: "turn", d: 0.2, a: 30, o: [12, 12] },
    ],
  ],
});
