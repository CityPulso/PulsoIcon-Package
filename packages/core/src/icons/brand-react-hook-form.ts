import { icon } from "../icon.js";

// Drawn after Simple Icons "reacthookform" (CC0-1.0). React Hook Form is a trademark of its owner.
export const BrandReactHookForm = icon("BrandReactHookForm", "brand-react-hook-form", {
  nodes: [
    ["path", { d: "M15 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }],
    ["rect", { x: "9", y: "2", width: "6", height: "4", rx: "1" }, { r: "lift", y: -0.4, a: 0, o: [12, 4] }],
    ["path", { d: "M8 11h3M13 11h3" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M8 16h3M13 16h3" }, { r: "draw", d: 0.25 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 3L14 3L14 5L10 5Z" }, { r: "lift", y: -0.4, a: 0, o: [12, 4] }],
    [
      "path",
      {
        d: "M6.88 5L8 5L8 6.25L8.75 7L15.25 7L16 6.25L16 5L17.13 5L17.5 5.13L17.88 5.5L18 5.88L18 20.13L17.88 20.5L17.5 20.88L17.13 21L6.88 21L6.5 20.88L6.13 20.5L6 20.13L6 5.88L6.13 5.5L6.5 5.13Z",
      },
    ],
    ["path", { d: "M15 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", fill: "none" }],
    ["rect", { x: "9", y: "2", width: "6", height: "4", rx: "1", fill: "none" }, { r: "lift", y: -0.4, a: 0, o: [12, 4] }],
    ["path", { d: "M15 4L15 6L9 6L9 4" }, { r: "lift", y: -0.4, a: 0, o: [12, 4] }, "cut"],
    ["path", { d: "M8 11h3M13 11h3" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M8 16h3M13 16h3" }, { r: "draw", d: 0.25 }, "cut"],
  ],
});
