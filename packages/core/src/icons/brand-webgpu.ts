import { icon } from "../icon.js";

// Drawn after Simple Icons "webgpu" (CC-BY-4.0). WebGPU is a trademark of its owner.
export const BrandWebgpu = icon("BrandWebgpu", "brand-webgpu", {
  nodes: [
    ["path", { d: "M2 6h10L7 18z" }, { r: "drop", y: -1, a: 2 }],
    ["path", { d: "M13 6h9l-4.5 9z" }, { r: "drop", y: -1, a: 2, d: 0.1 }],
    ["path", { d: "M17.5 6l-2.25 4.5h4.5z" }, { r: "pop", d: 0.25, o: [17.5, 9] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3.5 7L10.5 7L7 15.38Z" }, { r: "drop", y: -1, a: 2 }],
    ["path", { d: "M17.5 8.25L18.13 9.5L16.88 9.5Z" }, { r: "pop", d: 0.25, o: [17.5, 9] }],
    ["path", { d: "M2 6h10L7 18z", fill: "none" }, { r: "drop", y: -1, a: 2 }],
    ["path", { d: "M13 6h9l-4.5 9z", fill: "none" }, { r: "drop", y: -1, a: 2, d: 0.1 }],
    ["path", { d: "M17.5 6l-2.25 4.5h4.5z", fill: "none" }, { r: "pop", d: 0.25, o: [17.5, 9] }],
  ],
});
