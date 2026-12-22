import { icon } from "../icon.js";

// Drawn after Simple Icons "formik" (CC0-1.0). Formik is a trademark of its owner.
export const BrandFormik = icon("BrandFormik", "brand-formik", {
  nodes: [
    ["rect", { x: "3", y: "7", width: "12", height: "14", rx: "0.5" }, { r: "press", a: 0.04, o: [9, 21] }],
    ["path", { d: "M3 7l5-4h13l-6 4M21 3v14l-6 4" }],
    ["path", { d: "M3 11.7h12M3 16.3h12M9 7v4.7M6 11.7v4.6M12 11.7v4.6M9 16.3V21" }, { r: "draw", d: 0.1 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["rect", { x: "3", y: "7", width: "12", height: "14", rx: "0.5", fill: "none" }, { r: "press", a: 0.04, o: [9, 21] }],
    ["path", { d: "M3 7l5-4h13l-6 4M21 3v14l-6 4", fill: "none" }],
    ["path", { d: "M3 11.7h12M3 16.3h12M9 7v4.7M6 11.7v4.6M12 11.7v4.6M9 16.3V21", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
