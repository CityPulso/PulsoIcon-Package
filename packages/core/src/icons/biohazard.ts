import { icon } from "../icon.js";

// Solid from Tabler Icons "biohazard" filled (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Biohazard = icon("Biohazard", "biohazard", {
  svg: { r: "spin", a: 120 },
  nodes: [
    ["circle", { cx: "12", cy: "11.9", r: "2" }],
    ["path", { d: "M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6" }],
    ["path", { d: "m8.9 10.1 1.4.8" }],
    ["path", { d: "M17.3 3.4c.9 2.5 0 5.2-2.2 6.7 2.4-1.2 5.2-.6 6.9 1.5" }],
    ["path", { d: "m15.1 10.1-1.4.8" }],
    ["path", { d: "M16.7 20.8c-2.6-.4-4.6-2.6-4.7-5.3-.2 2.6-2.1 4.8-4.7 5.2" }],
    ["path", { d: "M12 13.9v1.6" }],
    ["path", { d: "M13.5 5.4c-1-.2-2-.2-3 0" }],
    ["path", { d: "M17 16.4c.7-.7 1.2-1.6 1.5-2.5" }],
    ["path", { d: "M5.5 13.9c.3.9.8 1.8 1.5 2.5" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M11.63 11L12.38 11L12.88 11.5L12.88 12.38L12.13 12.88L11.88 12.88L11.13 12.38L11.13 11.5Z" }],
    ["circle", { cx: "12", cy: "11.9", r: "2", fill: "none" }],
    ["path", { d: "M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6", fill: "none" }],
    ["path", { d: "m8.9 10.1 1.4.8", fill: "none" }],
    ["path", { d: "M17.3 3.4c.9 2.5 0 5.2-2.2 6.7 2.4-1.2 5.2-.6 6.9 1.5", fill: "none" }],
    ["path", { d: "m15.1 10.1-1.4.8", fill: "none" }],
    ["path", { d: "M16.7 20.8c-2.6-.4-4.6-2.6-4.7-5.3-.2 2.6-2.1 4.8-4.7 5.2", fill: "none" }],
    ["path", { d: "M12 13.9v1.6", fill: "none" }],
    ["path", { d: "M13.5 5.4c-1-.2-2-.2-3 0", fill: "none" }],
    ["path", { d: "M17 16.4c.7-.7 1.2-1.6 1.5-2.5", fill: "none" }],
    ["path", { d: "M5.5 13.9c.3.9.8 1.8 1.5 2.5", fill: "none" }],
  ],
});
