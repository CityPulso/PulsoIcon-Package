import { icon } from "../icon.js";

// Drawn after Simple Icons "tailscale" (CC0-1.0). Tailscale is a trademark of its owner.
export const BrandTailscale = icon("BrandTailscale", "brand-tailscale", {
  nodes: [
    ["circle", { cx: "5", cy: "5", r: "2.5" }],
    ["circle", { cx: "5", cy: "12", r: "1" }, { r: "pulse", d: 0.06, o: [5, 12] }],
    ["circle", { cx: "5", cy: "19", r: "2.5" }],
    ["circle", { cx: "12", cy: "5", r: "2.5" }],
    ["circle", { cx: "12", cy: "12", r: "1" }, { r: "pulse", d: 0.12, o: [12, 12] }],
    ["circle", { cx: "12", cy: "19", r: "1" }, { r: "pulse", d: 0.18, o: [12, 19] }],
    ["circle", { cx: "19", cy: "5", r: "2.5" }],
    ["circle", { cx: "19", cy: "12", r: "1" }, { r: "pulse", d: 0.18, o: [19, 12] }],
    ["circle", { cx: "19", cy: "19", r: "2.5" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 3.5L6 3.88L6.5 5L6.13 6L5 6.5L4 6.13L3.5 5L3.88 4Z" }],
    ["path", { d: "M12 3.5L13 3.88L13.5 5L13.13 6L12 6.5L11 6.13L10.5 5L10.88 4Z" }],
    ["path", { d: "M19 3.5L20 3.88L20.5 5L20.13 6L19 6.5L18 6.13L17.5 5L17.88 4Z" }],
    ["path", { d: "M5 17.5L6 17.88L6.5 19L6.13 20L5 20.5L4 20.13L3.5 19L3.88 18Z" }],
    ["path", { d: "M19 17.5L20 17.88L20.5 19L20.13 20L19 20.5L18 20.13L17.5 19L17.88 18Z" }],
    ["circle", { cx: "5", cy: "5", r: "2.5", fill: "none" }],
    ["circle", { cx: "5", cy: "12", r: "1", fill: "none" }, { r: "pulse", d: 0.06, o: [5, 12] }],
    ["circle", { cx: "5", cy: "19", r: "2.5", fill: "none" }],
    ["circle", { cx: "12", cy: "5", r: "2.5", fill: "none" }],
    ["circle", { cx: "12", cy: "12", r: "1", fill: "none" }, { r: "pulse", d: 0.12, o: [12, 12] }],
    ["circle", { cx: "12", cy: "19", r: "1", fill: "none" }, { r: "pulse", d: 0.18, o: [12, 19] }],
    ["circle", { cx: "19", cy: "5", r: "2.5", fill: "none" }],
    ["circle", { cx: "19", cy: "12", r: "1", fill: "none" }, { r: "pulse", d: 0.18, o: [19, 12] }],
    ["circle", { cx: "19", cy: "19", r: "2.5", fill: "none" }],
  ],
});
