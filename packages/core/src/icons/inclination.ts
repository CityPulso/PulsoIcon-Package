import { icon } from "../icon.js";

// Adapted from Iconoir "inclination" (MIT, Copyright (c) 2021 Luca Burgio).
export const Inclination = icon("Inclination", "inclination", {
  nodes: [
    ["path", { d: "M22 19H3.41074C2.88164 19 2.61154 18.3649 2.97855 17.9838L16.4444 4" }, { r: "tilt", a: 4, o: [3, 19] }],
    ["path", { d: "M20 16C19.5 12.5 19 11 17 8" }, { r: "draw" }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M22 19H3.41074C2.88164 19 2.61154 18.3649 2.97855 17.9838L16.4444 4", fill: "none" }, { r: "tilt", a: 4, o: [3, 19] }],
    ["path", { d: "M20 16C19.5 12.5 19 11 17 8", fill: "none" }, { r: "draw" }],
  ],
});
