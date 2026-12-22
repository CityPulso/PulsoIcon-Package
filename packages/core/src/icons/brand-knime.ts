import { icon } from "../icon.js";

// Drawn after Simple Icons "knime" (CC0-1.0). KNIME is a trademark of its owner.
export const BrandKnime = icon("BrandKnime", "brand-knime", {
  nodes: [
    ["path", { d: "M12 3L21.5 20L2.5 20z" }],
    ["path", { d: "M15.32 8.95L14.85 20L5.82 14.05z" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M15.16 12.82L11.69 17.92L9.15 12.27z" }, { r: "draw", d: 0.2 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M12 3L21.5 20L2.5 20z", fill: "none" }],
    ["path", { d: "M15.32 8.95L14.85 20L5.82 14.05z", fill: "none" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M15.16 12.82L11.69 17.92L9.15 12.27z", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
