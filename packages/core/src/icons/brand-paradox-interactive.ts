import { icon } from "../icon.js";

// Drawn after Simple Icons "paradoxinteractive" (CC0-1.0). Paradox Interactive is a trademark of its owner.
export const BrandParadoxInteractive = icon("BrandParadoxInteractive", "brand-paradox-interactive", {
  nodes: [
    ["path", { d: "M15.5 3.5a9 9 0 1 0 5.5 9.5" }, { r: "draw", o: [12, 12] }],
    ["path", { d: "M15.5 3.5 18.5 2l.5 3 2.5 1-2.5 2 1 3" }, { r: "wobble", d: 0.2, a: 8, o: [18.5, 6] }],
    ["path", { d: "M12 8.5c-2.5 0-4 1.5-4 3.5s1.5 3.5 4 3.5l2 2.5M14 12l2.5 1.5" }, { r: "sway", d: 0.1, a: 6, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10.25 4.13L12.75 4.25L12.88 4.38L14.38 4.38L14.5 4.5L15.88 4.5L18 8.13L19.13 11.5L19.75 12L20.25 12L20.38 12.25L19.75 13.13L19.63 13.63L17.88 17.25L13.63 19.63L13.25 19.5L12.25 19.5L12.13 19.38L11.13 19.38L11 19.25L10.13 19.25L10 19.13L9 19.13L8.25 18.63L6.75 17.13L5.63 16.25L5.13 15.63L4.88 13.88L4.25 11.5L4.25 10.88L6 7L6 6.75L6.63 6.25Z",
      },
      { r: "draw", o: [12, 12] },
    ],
    ["path", { d: "M15.5 3.5a9 9 0 1 0 5.5 9.5", fill: "none" }, { r: "draw", o: [12, 12] }],
    ["path", { d: "M15.5 3.5 18.5 2l.5 3 2.5 1-2.5 2 1 3", fill: "none" }, { r: "wobble", d: 0.2, a: 8, o: [18.5, 6] }],
    ["path", { d: "M12 8.5c-2.5 0-4 1.5-4 3.5s1.5 3.5 4 3.5l2 2.5M14 12l2.5 1.5" }, { r: "sway", d: 0.1, a: 6, o: [12, 12] }, "cut"],
  ],
});
