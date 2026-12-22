import { icon } from "../icon.js";

// Drawn after Simple Icons "elsevier" (CC0-1.0). Elsevier is a trademark of its owner.
export const BrandElsevier = icon("BrandElsevier", "brand-elsevier", {
  nodes: [
    ["path", { d: "M12 21v-7m0 2.5-3-2.5m3 1 3-3" }, { r: "draw", o: [12, 21] }],
    ["path", { d: "M8 14a4 4 0 0 1-2.5-7A4.5 4.5 0 0 1 12 3.5a4.5 4.5 0 0 1 6.5 3.5 4 4 0 0 1-2.5 7" }, { r: "sway", a: 4, o: [12, 21] }],
    ["path", { d: "M4 21h16" }],
  ],
  // Filled as a drawing: its closed shapes are bodies, not letters.
  solid: [
    ["path", { d: "M12 21v -7", fill: "none" }, { r: "draw", o: [12, 21] }],
    ["path", { d: "M12 16.5l-3 -2.5", fill: "none" }, { r: "draw", o: [12, 21] }],
    ["path", { d: "M12 15l3 -3" }, { r: "draw", o: [12, 21] }, "line"],
    ["path", { d: "M8 14a4 4 0 0 1-2.5-7A4.5 4.5 0 0 1 12 3.5a4.5 4.5 0 0 1 6.5 3.5 4 4 0 0 1-2.5 7Z" }, { r: "sway", a: 4, o: [12, 21] }],
    ["path", { d: "M4 21h16", fill: "none" }],
  ],
});
