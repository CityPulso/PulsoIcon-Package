import { icon } from "../icon.js";

// Drawn after Phosphor Icons "hands-praying" (MIT, Copyright (c) 2023 Phosphor Icons).
export const HandsPraying = icon("HandsPraying", "hands-praying", {
  nodes: [
    ["path", { d: "M8.5 17.5 12 14V6a2 2 0 0 0-3.85-.77L4.5 13.5" }, { r: "press", a: 0.06, o: [12, 14] }],
    ["path", { d: "M15.5 17.5 12 14V6a2 2 0 0 1 3.85-.77l3.65 8.27" }, { r: "press", a: 0.06, o: [12, 14] }],
    ["path", { d: "M4.5 13.5l4 4-2 2-4-4Z" }, { r: "press", a: 0.06, o: [12, 14] }],
    ["path", { d: "m19.5 13.5-4 4 2 2 4-4Z" }, { r: "press", a: 0.06, o: [12, 14] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.88 5L10.5 5.13L10.88 5.5L11 5.88L11 13.63L8.5 16.13L5.75 13.38L5.75 13.13L8.5 7.13L9 5.75L9.5 5.13Z" }, { r: "press", a: 0.06, o: [12, 14] }],
    ["path", { d: "M13.88 5L14.5 5.13L15 5.75L15.5 7.13L18.25 13.13L18.25 13.38L15.5 16.13L13 13.63L13 5.88L13.13 5.5L13.5 5.13Z" }, { r: "press", a: 0.06, o: [12, 14] }],
    ["path", { d: "M8.5 17.5 12 14V6a2 2 0 0 0-3.85-.77L4.5 13.5", fill: "none" }, { r: "press", a: 0.06, o: [12, 14] }],
    ["path", { d: "M12 13.75L12 6L11.89 5.32L11.77 5.12" }, { r: "press", a: 0.06, o: [12, 14] }, "cut"],
    ["path", { d: "M15.5 17.5 12 14V6a2 2 0 0 1 3.85-.77l3.65 8.27", fill: "none" }, { r: "press", a: 0.06, o: [12, 14] }],
    ["path", { d: "M12 13.75L12 6L12.11 5.32L12.23 5.12" }, { r: "press", a: 0.06, o: [12, 14] }, "cut"],
    ["path", { d: "M4.5 13.5l4 4-2 2-4-4Z", fill: "none" }, { r: "press", a: 0.06, o: [12, 14] }],
    ["path", { d: "m19.5 13.5-4 4 2 2 4-4Z", fill: "none" }, { r: "press", a: 0.06, o: [12, 14] }],
  ],
});
