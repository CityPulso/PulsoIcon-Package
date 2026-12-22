import { icon } from "../icon.js";

// Drawn after Simple Icons "lastpass" (CC0-1.0). LastPass is a trademark of its owner.

export const BrandLastpass = icon("BrandLastpass", "brand-lastpass", {
  nodes: [
    ["circle", { cx: "4", cy: "12", r: "1.5" }, { r: "pop", o: [4, 12] }],
    ["circle", { cx: "9.5", cy: "12", r: "1.5" }, { r: "pop", d: 0.1, o: [9.5, 12] }],
    ["circle", { cx: "15", cy: "12", r: "1.5" }, { r: "pop", d: 0.2, o: [15, 12] }],
    ["path", { d: "M20.5 7v10" }, { r: "blink", d: 0.3, o: [20.5, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 11.5L4.5 12L4 12.5L3.5 12Z" }, { r: "pop", o: [4, 12] }],
    ["path", { d: "M9.5 11.5L10 12L9.5 12.5L9 12Z" }, { r: "pop", d: 0.1, o: [9.5, 12] }],
    ["path", { d: "M15 11.5L15.5 12L15 12.5L14.5 12Z" }, { r: "pop", d: 0.2, o: [15, 12] }],
    ["circle", { cx: "4", cy: "12", r: "1.5", fill: "none" }, { r: "pop", o: [4, 12] }],
    ["circle", { cx: "9.5", cy: "12", r: "1.5", fill: "none" }, { r: "pop", d: 0.1, o: [9.5, 12] }],
    ["circle", { cx: "15", cy: "12", r: "1.5", fill: "none" }, { r: "pop", d: 0.2, o: [15, 12] }],
    ["path", { d: "M20.5 7v10", fill: "none" }, { r: "blink", d: 0.3, o: [20.5, 12] }],
  ],
});
