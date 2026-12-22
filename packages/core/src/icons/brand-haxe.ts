import { icon } from "../icon.js";

// Drawn after Simple Icons "haxe" (CC0-1.0). Haxe is a trademark of its owner.

export const BrandHaxe = icon("BrandHaxe", "brand-haxe", {
  nodes: [
    ["rect", { x: "3", y: "3", width: "18", height: "18" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M12 3l9 9-9 9-9-9z" }, { r: "turn", a: 45, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 4L9.63 4L4 9.63Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M14.38 4L20 4L20 9.63Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M12 4.38L19.63 12L12 19.63L4.38 12Z" }, { r: "turn", a: 45, o: [12, 12] }],
    ["path", { d: "M4 14.38L9.63 20L4 20Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M20 14.38L20 20L14.38 20Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M12 3l9 9-9 9-9-9z", fill: "none" }, { r: "turn", a: 45, o: [12, 12] }],
    ["path", { d: "M12.53 3.53L20.47 11.47" }, { r: "turn", a: 45, o: [12, 12] }, "cut"],
    ["path", { d: "M20.47 12.53L12.53 20.47" }, { r: "turn", a: 45, o: [12, 12] }, "cut"],
    ["path", { d: "M11.47 20.47L3.53 12.53" }, { r: "turn", a: 45, o: [12, 12] }, "cut"],
    ["path", { d: "M3.53 11.47L11.47 3.53" }, { r: "turn", a: 45, o: [12, 12] }, "cut"],
  ],
});
