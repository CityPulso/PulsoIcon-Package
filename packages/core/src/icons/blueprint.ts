import { icon } from "../icon.js";

// Drawn after Phosphor Icons "blueprint" (MIT, Copyright (c) 2023 Phosphor Icons).

export const Blueprint = icon("Blueprint", "blueprint", {
  nodes: [
    ["path", { d: "M6 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a2 2 0 0 1 0-4h2V6a2 2 0 0 0-4 0v12" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M12 9v8" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M16 9v8" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M9.5 11.5h9" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M9.5 14.5h9" }, { r: "draw", d: 0.4 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 5L4.63 5.25L5 6L5 15L3.5 15L3.38 15.13L3 15.13L3 6L3.25 5.38Z" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M7 7L20 7L20 19L4 19L3.38 18.75L3 18L3.38 17.25L4 17L6.25 17L7 16.25Z" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M13 12.5L15 12.5L15 13.5L13 13.5Z" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M6 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a2 2 0 0 1 0-4h2V6a2 2 0 0 0-4 0v12", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M2.48 16.75L2.59 16.59L3.23 16.15L4 16L6 16L6 6.25" }, { r: "press", a: 0.04, o: [12, 20] }, "cut"],
    ["path", { d: "M12 9v8" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M16 9v8" }, { r: "draw", d: 0.2 }, "cut"],
    ["path", { d: "M9.5 11.5h9" }, { r: "draw", d: 0.3 }, "cut"],
    ["path", { d: "M9.5 14.5h9" }, { r: "draw", d: 0.4 }, "cut"],
  ],
});
