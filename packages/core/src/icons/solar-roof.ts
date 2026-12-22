import { icon } from "../icon.js";

// Drawn after Phosphor Icons "solar-roof" (MIT, Copyright (c) 2023 Phosphor Icons).

export const SolarRoof = icon("SolarRoof", "solar-roof", {
  nodes: [
    ["path", { d: "M11 20v-9L6.5 4 2 11v9h19.5v-9" }],
    ["path", { d: "M6.5 4H17l4.5 7H11" }],
    ["path", { d: "M8.75 7.5h10.5" }, { r: "flicker", d: 0.05, o: [14, 7.5] }],
    ["path", { d: "m11.75 4 4.5 7" }, { r: "flicker", d: 0.15, o: [14, 7.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.5 5.88L10 11.25L10 19L3 19L3 11.25Z" }],
    ["path", { d: "M10.63 8.5L13.38 8.5L13.75 8.88L14.38 10L11.5 10Z" }, { r: "flicker", d: 0.05, o: [14, 7.5] }],
    ["path", { d: "M12 12L20.5 12L20.5 19L12 19Z" }],
    ["path", { d: "M11 20v-9L6.5 4 2 11v9h19.5v-9", fill: "none" }],
    ["path", { d: "M11 19.5L11 11L9.01 7.91" }, undefined, "cut"],
    ["path", { d: "M6.5 4H17l4.5 7H11", fill: "none" }],
    ["path", { d: "M15.75 11L11 11" }, undefined, "cut"],
    ["path", { d: "M8.75 7.5h10.5", fill: "none" }, { r: "flicker", d: 0.05, o: [14, 7.5] }],
    ["path", { d: "M13 7.5L13.5 7.5" }, { r: "flicker", d: 0.05, o: [14, 7.5] }, "cut"],
    ["path", { d: "m11.75 4 4.5 7", fill: "none" }, { r: "flicker", d: 0.15, o: [14, 7.5] }],
    ["path", { d: "M14.26 7.91L14.53 8.32" }, { r: "flicker", d: 0.15, o: [14, 7.5] }, "cut"],
  ],
});
