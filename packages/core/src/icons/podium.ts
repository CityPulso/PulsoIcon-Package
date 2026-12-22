import { icon } from "../icon.js";

export const Podium = icon("Podium", "podium", {
  nodes: [
    ["path", { d: "M12 6V2h-1" }, { r: "float", d: 0.05, a: 1.5, o: [11.5, 4] }],
    ["path", { d: "M9 15a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M9 21V11a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v10" }, { r: "press", a: 0.04, o: [12, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 11L14 11L14 20L10 20Z" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M4 15L8 15L8 20L4 20Z" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M16 17L20 17L20 20L16 20Z" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M12 6V2h-1", fill: "none" }, { r: "float", d: 0.05, a: 1.5, o: [11.5, 4] }],
    ["path", { d: "M9 15a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M9 15L8.92 14.62L8.71 14.29" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M15.29 16.29L15.08 16.62L15 17" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M9 21V11a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v10", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M9 20.5L9 14" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M15 16L15 20.5" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
  ],
});
