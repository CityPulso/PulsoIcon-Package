import { icon } from "../icon.js";

// Adapted from Tabler Icons "git-pull-request-locked-ai" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const GitPullRequestLockedAi = icon("GitPullRequestLockedAi", "git-pull-request-locked-ai", {
  nodes: [
    ["path", { d: "M4 18a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }],
    ["path", { d: "M4 6a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }],
    ["path", { d: "M6 8v8" }],
    ["path", { d: "M11 6h5a2 2 0 0 1 2 2v3.25" }, { r: "drawBack" }],
    ["path", { d: "M14 9l-3 -3l3 -3" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M14 19h4" }, { r: "draw", d: 0.35 }],
    ["path", { d: "M21 15v6" }, { r: "draw", d: 0.4 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 5L6.63 5.25L7 6L6.75 6.63L6 7L5.38 6.75L5 6L5.25 5.38Z" }],
    ["path", { d: "M16 16L16.75 16.38L17 17L17 18L15 18L15 17L15.13 16.63L15.38 16.25Z" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M6 17L6.63 17.25L7 18L6.75 18.63L6 19L5.38 18.75L5 18L5.25 17.38Z" }],
    ["path", { d: "M4 18a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }],
    ["path", { d: "M4 6a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }],
    ["path", { d: "M6 8v8", fill: "none" }],
    ["path", { d: "M11 6h5a2 2 0 0 1 2 2v3.25", fill: "none" }, { r: "drawBack" }],
    ["path", { d: "M14 9l-3 -3l3 -3", fill: "none" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4", fill: "none" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M14 19h4", fill: "none" }, { r: "draw", d: 0.35 }],
    ["path", { d: "M21 15v6", fill: "none" }, { r: "draw", d: 0.4 }],
  ],
});
