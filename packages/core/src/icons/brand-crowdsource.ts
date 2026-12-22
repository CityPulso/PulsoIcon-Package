import { icon } from "../icon.js";

// Drawn after Simple Icons "crowdsource" (CC0-1.0). Crowdsource is a trademark of its owner.
export const BrandCrowdsource = icon("BrandCrowdsource", "brand-crowdsource", {
  nodes: [
    ["path", { d: "M3 9c0 6 3.5 11 9 11s9-5 9-11" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["path", { d: "M9 20v-1a3 3 0 0 1 6 0v1" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["circle", { cx: "12", cy: "11.5", r: "1.5" }, { r: "float", d: 0.15 }],
    ["circle", { cx: "7.5", cy: "7", r: "1.5" }, { r: "float", d: 0.05 }],
    ["circle", { cx: "16.5", cy: "7", r: "1.5" }, { r: "float", d: 0.1 }],
    ["circle", { cx: "12", cy: "3.5", r: "1.5" }, { r: "float" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 3L12.5 3.5L12 4L11.5 3.5Z" }, { r: "float" }],
    ["path", { d: "M7.5 6.5L8 7L7.5 7.5L7 7Z" }, { r: "float", d: 0.05 }],
    ["path", { d: "M16.5 6.5L17 7L16.5 7.5L16 7Z" }, { r: "float", d: 0.1 }],
    ["path", { d: "M12 11L12.5 11.5L12 12L11.5 11.5Z" }, { r: "float", d: 0.15 }],
    [
      "path",
      { d: "M12 17L13.13 17.38L13.63 17.88L13.88 18.38L13.88 18.75L12.38 18.88L12.25 19L10.13 18.75L10.13 18.38L10.38 17.88L10.88 17.38Z" },
      { r: "press", a: 0.05, o: [12, 20] },
    ],
    ["path", { d: "M3 9c0 6 3.5 11 9 11s9-5 9-11", fill: "none" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["path", { d: "M9 20v-1a3 3 0 0 1 6 0v1", fill: "none" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["circle", { cx: "12", cy: "11.5", r: "1.5", fill: "none" }, { r: "float", d: 0.15 }],
    ["circle", { cx: "7.5", cy: "7", r: "1.5", fill: "none" }, { r: "float", d: 0.05 }],
    ["circle", { cx: "16.5", cy: "7", r: "1.5", fill: "none" }, { r: "float", d: 0.1 }],
    ["circle", { cx: "12", cy: "3.5", r: "1.5", fill: "none" }, { r: "float" }],
  ],
});
