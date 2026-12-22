import { icon } from "../icon.js";

// Drawn after Simple Icons "mingww64" (CC0-1.0). MinGW-w64 is a trademark of its owner.
export const BrandMingwW64 = icon("BrandMingwW64", "brand-mingw-w64", {
  nodes: [
    ["path", { d: "M12 3.5 15 6.5 12 9.5 9 6.5z" }, { r: "pop", o: [12, 6.5] }],
    ["path", { d: "M17.5 9 20.5 12 17.5 15 14.5 12z" }, { r: "pop", d: 0.08, o: [17.5, 12] }],
    ["path", { d: "M12 14.5 15 17.5 12 20.5 9 17.5z" }, { r: "pop", d: 0.16, o: [12, 17.5] }],
    ["path", { d: "M6.5 9 9.5 12 6.5 15 3.5 12z" }, { r: "pop", d: 0.24, o: [6.5, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 4.88L13.63 6.5L12 8.13L10.38 6.5Z" }, { r: "pop", o: [12, 6.5] }],
    ["path", { d: "M6.5 10.38L8.13 12L6.5 13.63L4.88 12Z" }, { r: "pop", d: 0.24, o: [6.5, 12] }],
    ["path", { d: "M17.5 10.38L19.13 12L17.5 13.63L15.88 12Z" }, { r: "pop", d: 0.08, o: [17.5, 12] }],
    ["path", { d: "M12 15.88L13.63 17.5L12 19.13L10.38 17.5Z" }, { r: "pop", d: 0.16, o: [12, 17.5] }],
    ["path", { d: "M12 3.5 15 6.5 12 9.5 9 6.5z", fill: "none" }, { r: "pop", o: [12, 6.5] }],
    ["path", { d: "M17.5 9 20.5 12 17.5 15 14.5 12z", fill: "none" }, { r: "pop", d: 0.08, o: [17.5, 12] }],
    ["path", { d: "M12 14.5 15 17.5 12 20.5 9 17.5z", fill: "none" }, { r: "pop", d: 0.16, o: [12, 17.5] }],
    ["path", { d: "M6.5 9 9.5 12 6.5 15 3.5 12z", fill: "none" }, { r: "pop", d: 0.24, o: [6.5, 12] }],
  ],
});
