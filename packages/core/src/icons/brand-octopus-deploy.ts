import { icon } from "../icon.js";

// Drawn after Simple Icons "octopusdeploy" (CC0-1.0). Octopus Deploy is a trademark of its owner.
export const BrandOctopusDeploy = icon("BrandOctopusDeploy", "brand-octopus-deploy", {
  nodes: [
    ["path", { d: "M7 13.5a7 7 0 0 1-1.5-4.5 6.5 6.5 0 0 1 13 0c0 1.7-.5 3.2-1.5 4.5" }, { r: "float", a: 1, o: [12, 9] }],
    ["path", { d: "M7 13.5c-1 2-2.8 3.3-4.5 3.5" }, { r: "sway", d: 0.05, o: [7, 13.5] }],
    ["path", { d: "M9.5 14.5c-.3 2.6-1.5 4.7-3.5 5.8" }, { r: "sway", d: 0.1, o: [9.5, 14.5] }],
    ["path", { d: "M12 15v6" }, { r: "sway", d: 0.15, o: [12, 15] }],
    ["path", { d: "M14.5 14.5c.3 2.6 1.5 4.7 3.5 5.8" }, { r: "sway", d: 0.1, o: [14.5, 14.5] }],
    ["path", { d: "M17 13.5c1 2 2.8 3.3 4.5 3.5" }, { r: "sway", d: 0.05, o: [17, 13.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 3.5L12.13 3.63L13.88 3.88L15.38 4.75L16.25 5.63L17.13 7.13L17.13 7.63L17.5 9L17.38 10.5L16.75 12.13L16.25 12.75L16 13.38L8 13.38L7.75 12.75L7 11.63L6.5 9.75L6.5 9L6.63 8.88L6.88 7.13L7.25 6.38L8.13 5.13L9.38 4.25L10.13 3.88L10.63 3.88Z",
      },
      { r: "float", a: 1, o: [12, 9] },
    ],
    ["path", { d: "M7 13.5a7 7 0 0 1-1.5-4.5 6.5 6.5 0 0 1 13 0c0 1.7-.5 3.2-1.5 4.5", fill: "none" }, { r: "float", a: 1, o: [12, 9] }],
    ["path", { d: "M7 13.5c-1 2-2.8 3.3-4.5 3.5", fill: "none" }, { r: "sway", d: 0.05, o: [7, 13.5] }],
    ["path", { d: "M9.5 14.5c-.3 2.6-1.5 4.7-3.5 5.8", fill: "none" }, { r: "sway", d: 0.1, o: [9.5, 14.5] }],
    ["path", { d: "M12 15v6", fill: "none" }, { r: "sway", d: 0.15, o: [12, 15] }],
    ["path", { d: "M14.5 14.5c.3 2.6 1.5 4.7 3.5 5.8", fill: "none" }, { r: "sway", d: 0.1, o: [14.5, 14.5] }],
    ["path", { d: "M17 13.5c1 2 2.8 3.3 4.5 3.5", fill: "none" }, { r: "sway", d: 0.05, o: [17, 13.5] }],
  ],
});
