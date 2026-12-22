import { icon } from "../icon.js";

// Drawn after Simple Icons "loopback" (CC0-1.0). LoopBack is a trademark of its owner.

export const BrandLoopback = icon("BrandLoopback", "brand-loopback", {
  nodes: [
    ["polygon", { points: "8.5 6 13.7 9 13.7 15 8.5 18 3.3 15 3.3 9" }, { r: "slide", x: 1, y: 0, a: 1, o: [8.5, 12] }],
    ["polygon", { points: "15.5 6 20.7 9 20.7 15 15.5 18 10.3 15 10.3 9" }, { r: "slide", x: -1, y: 0, a: 1, o: [15.5, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8.5 7.13L10 8L9.25 8.75L9.25 15.25L10 16L8.5 16.88L4.25 14.38L4.25 9.63Z" }, { r: "slide", x: 1, y: 0, a: 1, o: [8.5, 12] }],
    ["path", { d: "M15.5 7.13L19.75 9.63L19.75 14.38L15.5 16.88L14 16L14.75 15.25L14.75 8.75L14 8Z" }, { r: "slide", x: -1, y: 0, a: 1, o: [15.5, 12] }],
    ["path", { d: "M11.88 9.25L12.13 9.25L12.75 9.63L12.75 14.38L12.13 14.75L11.88 14.75L11.25 14.38L11.25 9.63Z" }, { r: "slide", x: 1, y: 0, a: 1, o: [8.5, 12] }],
    ["polygon", { points: "8.5 6 13.7 9 13.7 15 8.5 18 3.3 15 3.3 9", fill: "none" }, { r: "slide", x: 1, y: 0, a: 1, o: [8.5, 12] }],
    ["path", { d: "M12.45 8.28L13.7 9L13.7 15L12.45 15.72" }, { r: "slide", x: 1, y: 0, a: 1, o: [8.5, 12] }, "cut"],
    ["polygon", { points: "15.5 6 20.7 9 20.7 15 15.5 18 10.3 15 10.3 9", fill: "none" }, { r: "slide", x: -1, y: 0, a: 1, o: [15.5, 12] }],
    ["path", { d: "M11.55 15.72L10.3 15L10.3 9L11.55 8.28" }, { r: "slide", x: -1, y: 0, a: 1, o: [15.5, 12] }, "cut"],
  ],
});
