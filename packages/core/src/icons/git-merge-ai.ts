import { icon } from "../icon.js";

// Adapted from Tabler Icons "git-merge-ai" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const GitMergeAi = icon("GitMergeAi", "git-merge-ai", {
  nodes: [
    ["path", { d: "M5 18a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }],
    ["path", { d: "M5 6a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }],
    ["path", { d: "M7 8v8" }],
    ["path", { d: "M7 8a4 4 0 0 0 4 4h2" }, { r: "draw" }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M14 19h4" }, { r: "draw", d: 0.35 }],
    ["path", { d: "M21 15v6" }, { r: "draw", d: 0.4 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 5L7.63 5.25L8 6L7.75 6.63L7 7L6.38 6.75L6 6L6.25 5.38Z" }],
    ["path", { d: "M16 16L16.75 16.38L17 17L17 18L15 18L15 17L15.13 16.63L15.38 16.25Z" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M7 17L7.63 17.25L8 18L7.75 18.63L7 19L6.38 18.75L6 18L6.25 17.38Z" }],
    ["path", { d: "M5 18a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }],
    ["path", { d: "M5 6a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }],
    ["path", { d: "M7 8v8", fill: "none" }],
    ["path", { d: "M7 8a4 4 0 0 0 4 4h2", fill: "none" }, { r: "draw" }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4", fill: "none" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M14 19h4", fill: "none" }, { r: "draw", d: 0.35 }],
    ["path", { d: "M21 15v6", fill: "none" }, { r: "draw", d: 0.4 }],
  ],
});
