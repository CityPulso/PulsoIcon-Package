import { icon } from "../icon.js";

// Drawn after Simple Icons "transmission" (CC0-1.0). Transmission is a trademark of its owner.

export const BrandTransmission = icon("BrandTransmission", "brand-transmission", {
  nodes: [
    ["path", { d: "M9 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M12 2.5v13" }, { r: "draw" }],
    ["path", { d: "M8 11.5l4 4 4-4" }, { r: "slide", d: 0.1, x: 0, y: 1, a: 1.5 }],
  ],
  // Filled as a drawing: its closed shapes are bodies, not letters.
  solid: [
    ["path", { d: "M9 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4Z" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M12 2.5v13" }, { r: "draw" }, "line"],
    ["path", { d: "M8 11.5l4 4 4-4" }, { r: "slide", d: 0.1, x: 0, y: 1, a: 1.5 }, "line"],
  ],
});
