import { icon } from "../icon.js";

// Drawn after Simple Icons "jaeger" (CC0-1.0). Jaeger is a trademark of its owner.
export const BrandJaeger = icon("BrandJaeger", "brand-jaeger", {
  nodes: [
    ["path", { d: "M4.5 8.5h15" }, { r: "lift", a: 6, y: -1, o: [12, 8.5] }],
    ["path", { d: "M7.5 8.5c0-3 2-5 4.5-5s4.5 2 4.5 5" }, { r: "lift", a: 6, y: -1, o: [12, 8.5] }],
    ["path", { d: "M6.5 11v10M17.5 11v10" }],
    ["circle", { cx: "9.5", cy: "13", r: "1.5" }, { r: "blink", d: 0.2, o: [12, 13] }],
    ["circle", { cx: "14.5", cy: "13", r: "1.5" }, { r: "blink", d: 0.2, o: [12, 13] }],
    ["path", { d: "M11 17h2" }],
    ["path", { d: "M3 21h18" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M11.75 4.5L12.88 4.63L14 5.13L14.88 6.13L15.25 6.88L15.38 7.5L8.63 7.5L8.75 6.88L9.13 6.13L10 5.13L10.75 4.75L11.63 4.63Z" },
      { r: "lift", a: 6, y: -1, o: [12, 8.5] },
    ],
    ["path", { d: "M4.5 8.5h15", fill: "none" }, { r: "lift", a: 6, y: -1, o: [12, 8.5] }],
    ["path", { d: "M7.5 8.5c0-3 2-5 4.5-5s4.5 2 4.5 5", fill: "none" }, { r: "lift", a: 6, y: -1, o: [12, 8.5] }],
    ["path", { d: "M6.5 11v10M17.5 11v10", fill: "none" }],
    ["circle", { cx: "9.5", cy: "13", r: "1.5", fill: "none" }, { r: "blink", d: 0.2, o: [12, 13] }],
    ["circle", { cx: "14.5", cy: "13", r: "1.5", fill: "none" }, { r: "blink", d: 0.2, o: [12, 13] }],
    ["path", { d: "M11 17h2", fill: "none" }],
    ["path", { d: "M3 21h18", fill: "none" }],
  ],
});
