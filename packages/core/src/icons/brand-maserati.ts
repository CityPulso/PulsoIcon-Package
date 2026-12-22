import { icon } from "../icon.js";

// Drawn after Simple Icons "maserati" (CC0-1.0). Maserati is a trademark of its owner.
export const BrandMaserati = icon("BrandMaserati", "brand-maserati", {
  nodes: [
    ["path", { d: "M12 3v17M9.5 20.5h5" }, { r: "rise", a: 2 }],
    ["path", { d: "M10.5 5L12 3l1.5 2" }, { r: "rise", a: 2 }],
    ["path", { d: "M6 4.5c0 3.5 1.5 6 6 6.5s6-3 6-6.5" }, { r: "rise", a: 2 }],
    ["path", { d: "M4.5 6L6 4l1.5 2M16.5 6L18 4l1.5 2" }, { r: "rise", a: 2 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M12 3v17M9.5 20.5h5", fill: "none" }, { r: "rise", a: 2 }],
    ["path", { d: "M10.5 5L12 3l1.5 2", fill: "none" }, { r: "rise", a: 2 }],
    ["path", { d: "M6 4.5c0 3.5 1.5 6 6 6.5s6-3 6-6.5", fill: "none" }, { r: "rise", a: 2 }],
    ["path", { d: "M4.5 6L6 4l1.5 2M16.5 6L18 4l1.5 2", fill: "none" }, { r: "rise", a: 2 }],
  ],
});
