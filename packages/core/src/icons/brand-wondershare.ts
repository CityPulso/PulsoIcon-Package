import { icon } from "../icon.js";

// Drawn after Simple Icons "wondershare" (CC0-1.0). Wondershare is a trademark of its owner.
export const BrandWondershare = icon("BrandWondershare", "brand-wondershare", {
  nodes: [
    ["polygon", { points: "2 8.5 5 5.5 11 11.5 8 14.5" }, { r: "pop", o: [6.5, 10] }],
    ["polygon", { points: "9.5 16 12.5 13 15.5 16 12.5 19" }, { r: "pop", d: 0.1, o: [12.5, 16] }],
    ["polygon", { points: "15 9.5 18 6.5 21 9.5 18 12.5" }, { r: "pop", d: 0.2, o: [18, 9.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 6.88L9.63 11.5L8 13.13L3.38 8.5Z" }, { r: "pop", o: [6.5, 10] }],
    ["path", { d: "M18 7.88L19.63 9.5L18 11.13L16.38 9.5Z" }, { r: "pop", d: 0.2, o: [18, 9.5] }],
    ["path", { d: "M12.5 14.38L14.13 16L12.5 17.63L10.88 16Z" }, { r: "pop", d: 0.1, o: [12.5, 16] }],
    ["polygon", { points: "2 8.5 5 5.5 11 11.5 8 14.5", fill: "none" }, { r: "pop", o: [6.5, 10] }],
    ["polygon", { points: "9.5 16 12.5 13 15.5 16 12.5 19", fill: "none" }, { r: "pop", d: 0.1, o: [12.5, 16] }],
    ["polygon", { points: "15 9.5 18 6.5 21 9.5 18 12.5", fill: "none" }, { r: "pop", d: 0.2, o: [18, 9.5] }],
  ],
});
