import { icon } from "../icon.js";

// Adapted from Tabler Icons "world-ai" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const WorldAi = icon("WorldAi", "world-ai", {
  nodes: [
    ["path", { d: "M20.945 11c-.497 -4.5 -4.312 -8 -8.945 -8c-4.971 0 -9 4.029 -9 9c0 4.283 2.992 7.868 7 8.777" }],
    ["path", { d: "M3.6 9h16.8" }],
    ["path", { d: "M3.6 15h6.741" }],
    ["path", { d: "M11.5 3c-2.83 4.535 -3.33 10.07 -1.5 14.958" }],
    ["path", { d: "M12.5 3c1.549 2.482 2.4 5.263 2.553 8.074" }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M14 19h4" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M21 15v6" }, { r: "draw", d: 0.3 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 4.13L13.13 6.5L13.13 6.88L13.38 7.25L13.5 8L10.5 8L11 6.25Z" }],
    ["path", { d: "M9.38 4.5L9.5 4.5L9.5 4.75L8.75 6.38L8.38 8L5.13 8L5.75 7L7 5.75L7.88 5.13L8.13 5.13L8.63 4.75Z" }],
    ["path", { d: "M14.5 4.5L15.13 4.63L15.63 5L16.13 5.13L17.13 5.88L18.25 7L18.88 8L15.63 8L15.38 6.75L15.13 6.38L15.13 6Z" }],
    ["path", { d: "M4.38 10L8 10L8 11.63L7.88 11.75L8 14L4.38 14L4.25 13.88L4 11.63L4.13 11.5L4.13 10.5Z" }],
    ["path", { d: "M16 16L16.75 16.38L17 17L17 18L15 18L15 17L15.13 16.63L15.38 16.25Z" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M20.945 11c-.497 -4.5 -4.312 -8 -8.945 -8c-4.971 0 -9 4.029 -9 9c0 4.283 2.992 7.868 7 8.777", fill: "none" }],
    ["path", { d: "M3.6 9h16.8", fill: "none" }],
    ["path", { d: "M4.09 9L9.04 9" }, undefined, "cut"],
    ["path", { d: "M3.6 15h6.741", fill: "none" }],
    ["path", { d: "M11.5 3c-2.83 4.535 -3.33 10.07 -1.5 14.958", fill: "none" }],
    ["path", { d: "M11.14 3.65L10.55 4.74L9.81 6.56L9.26 8.68" }, undefined, "cut"],
    ["path", { d: "M12.5 3c1.549 2.482 2.4 5.263 2.553 8.074" }, undefined, "line"],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M14 19h4", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M21 15v6", fill: "none" }, { r: "draw", d: 0.3 }],
  ],
});
