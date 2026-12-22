import { icon } from "../icon.js";

// Drawn after Simple Icons "dwavesystems" (CC0-1.0). D-Wave Systems is a trademark of its owner.
export const BrandDWaveSystems = icon("BrandDWaveSystems", "brand-d-wave-systems", {
  nodes: [
    ["circle", { cx: "7", cy: "4.5", r: "1.5" }, { r: "pop" }],
    ["circle", { cx: "7", cy: "12", r: "1.5" }, { r: "pop", d: 0.08 }],
    ["circle", { cx: "16", cy: "12", r: "3" }, { r: "pulse", d: 0.16, a: 0.15, o: [16, 12] }],
    ["circle", { cx: "16", cy: "19.5", r: "1.5" }, { r: "pop", d: 0.24 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M16 10L17.13 10.38L17.63 10.88L18 12L17.63 13.13L17.13 13.63L16 14L14.88 13.63L14.38 13.13L14 12L14.38 10.88L14.88 10.38Z" },
      { r: "pulse", d: 0.16, a: 0.15, o: [16, 12] },
    ],
    ["circle", { cx: "7", cy: "4.5", r: "1.5", fill: "none" }, { r: "pop" }],
    ["circle", { cx: "7", cy: "12", r: "1.5", fill: "none" }, { r: "pop", d: 0.08 }],
    ["circle", { cx: "16", cy: "12", r: "3", fill: "none" }, { r: "pulse", d: 0.16, a: 0.15, o: [16, 12] }],
    ["circle", { cx: "16", cy: "19.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.24 }],
  ],
});
