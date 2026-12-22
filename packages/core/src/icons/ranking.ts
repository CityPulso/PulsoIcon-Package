import { icon } from "../icon.js";

// Drawn after Phosphor Icons "ranking" (MIT, Copyright (c) 2023 Phosphor Icons).
export const Ranking = icon("Ranking", "ranking", {
  nodes: [
    ["path", { d: "M2 20h20" }, { r: "draw", o: [12, 20] }],
    ["path", { d: "M9 20V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v15" }, { r: "grow", o: [12, 20] }],
    ["path", { d: "M9 11H4a1 1 0 0 0-1 1v8" }, { r: "grow", d: 0.1, o: [6, 20] }],
    ["path", { d: "M15 15h5a1 1 0 0 1 1 1v4" }, { r: "grow", d: 0.2, o: [18, 20] }],
    ["path", { d: "M11 9.5 12.5 8v5" }, { r: "pop", d: 0.35, o: [12, 10.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 5L14 5L14 19L10 19Z" }, { r: "grow", o: [12, 20] }],
    ["path", { d: "M4 12L8 12L8 19L4 19Z" }, { r: "grow", d: 0.1, o: [6, 20] }],
    ["path", { d: "M16 16L20 16L20 19L16 19Z" }, { r: "grow", d: 0.2, o: [18, 20] }],
    ["path", { d: "M2 20h20", fill: "none" }, { r: "draw", o: [12, 20] }],
    ["path", { d: "M9 20V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v15", fill: "none" }, { r: "grow", o: [12, 20] }],
    ["path", { d: "M9 19.5L9 11" }, { r: "grow", o: [12, 20] }, "cut"],
    ["path", { d: "M15 15L15 19.5" }, { r: "grow", o: [12, 20] }, "cut"],
    ["path", { d: "M9 11H4a1 1 0 0 0-1 1v8", fill: "none" }, { r: "grow", d: 0.1, o: [6, 20] }],
    ["path", { d: "M15 15h5a1 1 0 0 1 1 1v4", fill: "none" }, { r: "grow", d: 0.2, o: [18, 20] }],
    ["path", { d: "M11 9.5 12.5 8v5" }, { r: "pop", d: 0.35, o: [12, 10.5] }, "cut"],
  ],
});
