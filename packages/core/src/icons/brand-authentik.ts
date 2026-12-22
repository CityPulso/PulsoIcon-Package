import { icon } from "../icon.js";

// Drawn after Simple Icons "authentik" (CC0-1.0). Authentik is a trademark of its owner.
export const BrandAuthentik = icon("BrandAuthentik", "brand-authentik", {
  nodes: [
    ["path", { d: "M9 9V7.5a3 3 0 0 1 3-3h6.5a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V15" }, { r: "turn", a: 12, o: [4.5, 12] }],
    ["path", { d: "M13 4.5v4h2.5v-4" }, { r: "turn", a: 12, o: [4.5, 12] }],
    ["path", { d: "M6 12h6" }, { r: "turn", a: 12, o: [4.5, 12] }],
    ["circle", { cx: "4.5", cy: "12", r: "1.5" }, { r: "turn", a: 12, o: [4.5, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M14 5.5L14.5 5.5L14.5 7.5L14 7.5Z" }, { r: "turn", a: 12, o: [4.5, 12] }],
    ["path", { d: "M4.5 11.5L5 12L4.5 12.5L4 12Z" }, { r: "turn", a: 12, o: [4.5, 12] }],
    ["path", { d: "M9 9V7.5a3 3 0 0 1 3-3h6.5a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V15", fill: "none" }, { r: "turn", a: 12, o: [4.5, 12] }],
    ["path", { d: "M13 4.5v4h2.5v-4", fill: "none" }, { r: "turn", a: 12, o: [4.5, 12] }],
    ["path", { d: "M6 12h6", fill: "none" }, { r: "turn", a: 12, o: [4.5, 12] }],
    ["circle", { cx: "4.5", cy: "12", r: "1.5", fill: "none" }, { r: "turn", a: 12, o: [4.5, 12] }],
  ],
});
