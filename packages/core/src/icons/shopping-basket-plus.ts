import { icon } from "../icon.js";

export const ShoppingBasketPlus = icon("ShoppingBasketPlus", "shopping-basket-plus", {
  nodes: [
    ["path", { d: "m19 11-4-7" }, { r: "swing", d: 0.05, a: 10, o: [15, 11] }],
    ["path", { d: "M2 11h20" }, { r: "growX", d: 0.1, o: [12, 11] }],
    ["path", { d: "M12.5 20H7.1a2 2 0 0 1-2-1.6L3.5 11" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "m20.5 11-.5 2" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M4.5 15.5H13" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "m5 11 4-7" }, { r: "swing", d: 0.05, a: -10, o: [9, 11] }],
    ["path", { d: "m9 11 1 9" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M16 18h6" }, { r: "spin", d: 0.15, a: 90, o: [19, 18] }],
    ["path", { d: "M19 15v6" }, { r: "spin", d: 0.15, a: 90, o: [19, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.75 12L8.13 12L8.38 14.5L5.38 14.5L5.25 14.38L5 12.75Z" }, { r: "growX", d: 0.1, o: [12, 11] }],
    ["path", { d: "M5.75 16.5L8.63 16.5L8.88 19L6.88 19L6.38 18.75L6.13 18.38Z" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "m19 11-4-7", fill: "none" }, { r: "swing", d: 0.05, a: 10, o: [15, 11] }],
    ["path", { d: "M2 11h20", fill: "none" }, { r: "growX", d: 0.1, o: [12, 11] }],
    ["path", { d: "M5.5 11L6 11" }, { r: "growX", d: 0.1, o: [12, 11] }, "cut"],
    ["path", { d: "M12.5 20H7.1a2 2 0 0 1-2-1.6L3.5 11", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "m20.5 11-.5 2", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M4.5 15.5H13" }, { r: "press", a: 0.04, o: [12, 20] }, "line"],
    ["path", { d: "m5 11 4-7", fill: "none" }, { r: "swing", d: 0.05, a: -10, o: [9, 11] }],
    ["path", { d: "m9 11 1 9", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M16 18h6", fill: "none" }, { r: "spin", d: 0.15, a: 90, o: [19, 18] }],
    ["path", { d: "M19 15v6", fill: "none" }, { r: "spin", d: 0.15, a: 90, o: [19, 18] }],
  ],
});
