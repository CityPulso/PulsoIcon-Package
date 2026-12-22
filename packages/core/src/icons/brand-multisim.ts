import { icon } from "../icon.js";

// Drawn after Simple Icons "multisim" (CC0-1.0). Multisim is a trademark of its owner.
export const BrandMultisim = icon("BrandMultisim", "brand-multisim", {
  nodes: [
    ["path", { d: "M3 4.5h13" }, { r: "draw" }],
    ["circle", { cx: "18", cy: "4.5", r: "1.5" }, { r: "pop", d: 0.2, o: [18, 4.5] }],
    ["path", { d: "M3 9.5h4" }, { r: "draw", d: 0.08 }],
    ["circle", { cx: "9", cy: "9.5", r: "1.5" }, { r: "pop", d: 0.28, o: [9, 9.5] }],
    ["path", { d: "M10 21v-4" }, { r: "draw", d: 0.12 }],
    ["circle", { cx: "10", cy: "15.5", r: "1.5" }, { r: "pop", d: 0.32, o: [10, 15.5] }],
    ["path", { d: "M15 21v-9" }, { r: "draw", d: 0.16 }],
    ["circle", { cx: "15", cy: "10.5", r: "1.5" }, { r: "pop", d: 0.36, o: [15, 10.5] }],
    ["path", { d: "M20 21v-6" }, { r: "draw", d: 0.2 }],
    ["circle", { cx: "20", cy: "13.5", r: "1.5" }, { r: "pop", d: 0.4, o: [20, 13.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18 4L18.5 4.5L18 5L17.5 4.5Z" }, { r: "pop", d: 0.2, o: [18, 4.5] }],
    ["path", { d: "M9 9L9.5 9.5L9 10L8.5 9.5Z" }, { r: "pop", d: 0.28, o: [9, 9.5] }],
    ["path", { d: "M15 10L15.5 10.5L15 11L14.5 10.5Z" }, { r: "pop", d: 0.36, o: [15, 10.5] }],
    ["path", { d: "M20 13L20.5 13.5L20 14L19.5 13.5Z" }, { r: "pop", d: 0.4, o: [20, 13.5] }],
    ["path", { d: "M10 15L10.5 15.5L10 16L9.5 15.5Z" }, { r: "pop", d: 0.32, o: [10, 15.5] }],
    ["path", { d: "M3 4.5h13", fill: "none" }, { r: "draw" }],
    ["circle", { cx: "18", cy: "4.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.2, o: [18, 4.5] }],
    ["path", { d: "M3 9.5h4", fill: "none" }, { r: "draw", d: 0.08 }],
    ["circle", { cx: "9", cy: "9.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.28, o: [9, 9.5] }],
    ["path", { d: "M10 21v-4", fill: "none" }, { r: "draw", d: 0.12 }],
    ["circle", { cx: "10", cy: "15.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.32, o: [10, 15.5] }],
    ["path", { d: "M15 21v-9", fill: "none" }, { r: "draw", d: 0.16 }],
    ["circle", { cx: "15", cy: "10.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.36, o: [15, 10.5] }],
    ["path", { d: "M20 21v-6", fill: "none" }, { r: "draw", d: 0.2 }],
    ["circle", { cx: "20", cy: "13.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.4, o: [20, 13.5] }],
  ],
});
