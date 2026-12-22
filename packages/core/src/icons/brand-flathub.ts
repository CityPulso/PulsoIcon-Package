import { icon } from "../icon.js";

// Drawn after Simple Icons "flathub" (CC0-1.0). Flathub is a trademark of its owner.
export const BrandFlathub = icon("BrandFlathub", "brand-flathub", {
  nodes: [
    ["circle", { cx: "7", cy: "7", r: "4" }, { r: "pop", o: [7, 7] }],
    ["polygon", { points: "14 3.5 21 7 14 10.5" }, { r: "press", d: 0.1, a: 0.08, o: [17, 7] }],
    ["rect", { x: "3", y: "13", width: "8", height: "8", rx: "2.5" }, { r: "pop", d: 0.2, o: [7, 17] }],
    ["path", { d: "M17 13v8M13 17h8" }, { r: "spin", d: 0.3, o: [17, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7 4L7.13 4.13L8.13 4.25L9.13 4.88L9.75 5.88L9.88 6.88L10 7L9.88 7.13L9.75 8.13L9.13 9.13L8.13 9.75L7.13 9.88L7 10L6.88 9.88L5.88 9.75L4.88 9.13L4.25 8.13L4.13 7.13L4 7L4.13 6.88L4.25 5.88L4.88 4.88L5.88 4.25L6.88 4.13Z",
      },
      { r: "pop", o: [7, 7] },
    ],
    [
      "path",
      { d: "M15 5.13L16.63 6L16.88 6L17.63 6.5L17.88 6.5L18.63 7L18.88 7L18.63 7L17.88 7.5L17.63 7.5L16.88 8L16.63 8L15 8.88Z" },
      { r: "press", d: 0.1, a: 0.08, o: [17, 7] },
    ],
    ["path", { d: "M4 14L10 14L10 20L4 20Z" }, { r: "pop", d: 0.2, o: [7, 17] }],
    ["circle", { cx: "7", cy: "7", r: "4", fill: "none" }, { r: "pop", o: [7, 7] }],
    ["path", { d: "M7.44 10.91L7 11L6.56 10.91" }, { r: "pop", o: [7, 7] }, "cut"],
    ["polygon", { points: "14 3.5 21 7 14 10.5", fill: "none" }, { r: "press", d: 0.1, a: 0.08, o: [17, 7] }],
    ["rect", { x: "3", y: "13", width: "8", height: "8", rx: "2.5", fill: "none" }, { r: "pop", d: 0.2, o: [7, 17] }],
    ["path", { d: "M6.5 13L7.5 13" }, { r: "pop", d: 0.2, o: [7, 17] }, "cut"],
    ["path", { d: "M17 13v8M13 17h8", fill: "none" }, { r: "spin", d: 0.3, o: [17, 17] }],
  ],
});
