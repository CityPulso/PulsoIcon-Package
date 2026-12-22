import { icon } from "../icon.js";

export const BrandGoogleCloud = icon("BrandGoogleCloud", "brand-google-cloud", {
  nodes: [
    ["path", { d: "M10 19H7a5 5 0 0 1-.9-9.9A6 6 0 0 1 17.6 8 5.5 5.5 0 0 1 17.5 19H14" }, { r: "float", a: 1, o: [12, 12] }],
    ["path", { d: "M9.5 15.5a3 3 0 0 1 5 0" }, { r: "float", a: 1, d: 0.08, o: [12, 12] }],
  ],
  // Filled as a drawing: its closed shapes are bodies, not letters.
  solid: [
    ["path", { d: "M10 19H7a5 5 0 0 1-.9-9.9A6 6 0 0 1 17.6 8 5.5 5.5 0 0 1 17.5 19H14Z" }, { r: "float", a: 1, o: [12, 12] }],
    ["path", { d: "M9.5 15.5a3 3 0 0 1 5 0" }, { r: "float", a: 1, d: 0.08, o: [12, 12] }, "line"],
  ],
});
