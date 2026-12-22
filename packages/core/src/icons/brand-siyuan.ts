import { icon } from "../icon.js";

// Drawn after Simple Icons "siyuan" (CC0-1.0). SiYuan is a trademark of its owner.
export const BrandSiyuan = icon("BrandSiyuan", "brand-siyuan", {
  nodes: [
    ["path", { d: "M3 20V4l6 6 6-6 6 6v10l-6-6-6 6-6-6" }, { r: "draw" }],
    ["path", { d: "M9 10v10" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M15 4v10" }, { r: "draw", d: 0.25 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6.38L8 10.38L8 17.63L4 13.63Z" }, { r: "draw" }],
    ["path", { d: "M14 6.38L14 13.63L10 17.63L10 10.38Z" }, { r: "draw" }],
    ["path", { d: "M16 6.38L20 10.38L20 17.63L16 13.63Z" }, { r: "draw" }],
    ["path", { d: "M3 20V4l6 6 6-6 6 6v10l-6-6-6 6-6-6", fill: "none" }, { r: "draw" }],
    ["path", { d: "M3.88 14.88L3.53 14.53" }, { r: "draw" }, "cut"],
    ["path", { d: "M9 10v10" }, { r: "draw", d: 0.2 }, "line"],
    ["path", { d: "M15 4v10" }, { r: "draw", d: 0.25 }, "line"],
  ],
});
