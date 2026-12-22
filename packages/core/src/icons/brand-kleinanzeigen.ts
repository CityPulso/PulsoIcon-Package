import { icon } from "../icon.js";

// Drawn after Simple Icons "kleinanzeigen" (CC0-1.0). Kleinanzeigen is a trademark of its owner.
export const BrandKleinanzeigen = icon("BrandKleinanzeigen", "brand-kleinanzeigen", {
  text: true,
  nodes: [
    ["rect", { x: "4", y: "2", width: "6.5", height: "20", rx: "3.25" }, { r: "press", a: 0.04, o: [7.25, 22] }],
    ["path", { d: "M10.5 11a3 3 0 1 1 3 3.5" }, { r: "draw", d: 0.1 }],
    ["circle", { cx: "15.5", cy: "17", r: "4" }, { r: "pop", d: 0.15, o: [15.5, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 3L9.5 3L9.5 21L5 21Z" }, { r: "press", a: 0.04, o: [7.25, 22] }],
    ["path", { d: "M12.88 9.63L14 9.63L14.63 10L15 10.38L15.38 11.13L15.25 12L13.5 12.38L12.5 13.13L12.13 13.25L11.5 14.13L11.5 11.25L12 10.25Z" }, { r: "draw", d: 0.1 }],
    [
      "path",
      {
        d: "M16.25 14.25L16.63 14.25L17.63 14.88L18.25 15.88L18.38 16.88L18.5 17L18.38 17.13L18.25 18.13L17.63 19.13L16.63 19.75L15.63 19.88L15.5 20L15.38 19.88L14.38 19.75L13.38 19.13L12.75 18.13L12.63 17.13L12.5 17L12.63 16.88L12.75 15.88L13.13 15.38L13.25 15.5L13.88 15.5L14.75 15.13L15.13 15.13L15.63 14.88Z",
      },
      { r: "pop", d: 0.15, o: [15.5, 17] },
    ],
    ["rect", { x: "4", y: "2", width: "6.5", height: "20", rx: "3.25", fill: "none" }, { r: "press", a: 0.04, o: [7.25, 22] }],
    ["path", { d: "M10.5 9L10.5 19.25" }, { r: "press", a: 0.04, o: [7.25, 22] }, "cut"],
    ["path", { d: "M10.5 11a3 3 0 1 1 3 3.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M10.5 11L11.23 9.49L11.43 9.37" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M15.88 13.1L15.1 14.01L13.5 14.5" }, { r: "draw", d: 0.1 }, "cut"],
    ["circle", { cx: "15.5", cy: "17", r: "4", fill: "none" }, { r: "pop", d: 0.15, o: [15.5, 17] }],
    ["path", { d: "M12.05 18.9L11.8 18.53L11.5 17L11.8 15.47L12.42 14.54L12.67 14.17L13.97 13.3L15.5 13L15.94 13.09" }, { r: "pop", d: 0.15, o: [15.5, 17] }, "cut"],
  ],
});
