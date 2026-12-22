import { icon } from "../icon.js";

export const ShoppingBasket = icon("ShoppingBasket", "shopping-basket", {
  nodes: [
    ["path", { d: "m15 11-1 9" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "m19 11-4-7" }, { r: "swing", d: 0.05, a: 10, o: [15, 11] }],
    ["path", { d: "M2 11h20" }, { r: "growX", d: 0.1, o: [12, 11] }],
    ["path", { d: "m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M4.5 15.5h15" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "m5 11 4-7" }, { r: "swing", d: 0.05, a: -10, o: [9, 11] }],
    ["path", { d: "m9 11 1 9" }, { r: "press", a: 0.04, o: [12, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.75 12L8.13 12L8.38 14.5L5.38 14.5L5.25 14.38L5 12.75Z" }, { r: "growX", d: 0.1, o: [12, 11] }],
    ["path", { d: "M10.13 12L13.88 12L13.63 14.5L10.38 14.5Z" }, { r: "growX", d: 0.1, o: [12, 11] }],
    ["path", { d: "M15.88 12L19.38 12L19.25 12.13L18.75 14.5L15.63 14.5Z" }, { r: "growX", d: 0.1, o: [12, 11] }],
    ["path", { d: "M5.75 16.5L8.63 16.5L8.88 19L6.88 19L6.38 18.75L6.13 18.38Z" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M10.63 16.5L13.38 16.5L13.13 19L10.88 19Z" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M15.38 16.5L18.25 16.5L17.75 18.63L17.13 19L15.13 19Z" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "m15 11-1 9" }, { r: "press", a: 0.04, o: [12, 20] }, "line"],
    ["path", { d: "m19 11-4-7", fill: "none" }, { r: "swing", d: 0.05, a: 10, o: [15, 11] }],
    ["path", { d: "M2 11h20", fill: "none" }, { r: "growX", d: 0.1, o: [12, 11] }],
    ["path", { d: "M5.5 11L6 11" }, { r: "growX", d: 0.1, o: [12, 11] }, "cut"],
    ["path", { d: "M18 11L18.5 11" }, { r: "growX", d: 0.1, o: [12, 11] }, "cut"],
    ["path", { d: "m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M4.5 15.5h15" }, { r: "press", a: 0.04, o: [12, 20] }, "cut"],
    ["path", { d: "m5 11 4-7", fill: "none" }, { r: "swing", d: 0.05, a: -10, o: [9, 11] }],
    ["path", { d: "m9 11 1 9" }, { r: "press", a: 0.04, o: [12, 20] }, "line"],
  ],
});
