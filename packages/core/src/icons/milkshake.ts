import { icon } from "../icon.js";

// Adapted from Tabler Icons "milkshake" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Milkshake = icon("Milkshake", "milkshake", {
  nodes: [
    ["path", { d: "M17 10a5 5 0 0 0 -10 0" }, { r: "pop", o: [12, 9] }],
    ["path", { d: "M6 11a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v1a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1l0 -1" }],
    ["path", { d: "M7 13l1.81 7.243a1 1 0 0 0 .97 .757h4.44a1 1 0 0 0 .97 -.757l1.81 -7.243" }],
    ["path", { d: "M12 5v-2" }, { r: "tilt", d: 0.1, a: 10, o: [12, 5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 6L12.13 6.13L13.63 6.38L14.75 7.13L15.63 8.38L15.75 9L8.25 9L8.38 8.38L9.25 7.13L10.38 6.38L11.88 6.13Z" }, { r: "pop", o: [12, 9] }],
    ["path", { d: "M7 11L17 11L17 12L7 12Z" }],
    ["path", { d: "M8.25 14L15.75 14L15.5 14.5L14.25 19.88L14.13 20L9.88 20L9.75 19.88L9.38 18L9.13 17.5L8.5 14.5Z" }],
    ["path", { d: "M17 10a5 5 0 0 0 -10 0", fill: "none" }, { r: "pop", o: [12, 9] }],
    ["path", { d: "M6 11a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v1a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1l0 -1", fill: "none" }],
    ["path", { d: "M7.5 10L16.5 10" }, undefined, "cut"],
    ["path", { d: "M16.5 13L7.5 13" }, undefined, "cut"],
    ["path", { d: "M7 13l1.81 7.243a1 1 0 0 0 .97 .757h4.44a1 1 0 0 0 .97 -.757l1.81 -7.243", fill: "none" }],
    ["path", { d: "M12 5v-2", fill: "none" }, { r: "tilt", d: 0.1, a: 10, o: [12, 5] }],
  ],
});
