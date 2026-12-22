import { icon } from "../icon.js";

// Drawn after Simple Icons "cryptomator" (CC0-1.0). Cryptomator is a trademark of its owner.
export const BrandCryptomator = icon("BrandCryptomator", "brand-cryptomator", {
  nodes: [
    ["path", { d: "M7.5 9V8a4.5 4.5 0 0 1 9 0v1" }, { r: "lift", y: -1, a: 0, o: [12, 6] }],
    ["rect", { x: "5", y: "9", width: "14", height: "11", rx: "3" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["path", { d: "M5 13H3v3M19 13h2v3" }, { r: "swing", a: 10, o: [12, 13] }],
    ["circle", { cx: "12", cy: "13", r: "1.5" }, { r: "pop", d: 0.1, o: [12, 14] }],
    ["path", { d: "M12 14.5V17" }, { r: "pop", d: 0.1, o: [12, 14] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M12 4.5L12.13 4.63L13.25 4.75L14.13 5.25L14.75 5.88L15.13 6.5L15.38 7.88L15.5 8L8.5 8L8.63 7.88L8.75 6.75L9.25 5.88L9.88 5.25L10.5 4.88L11.88 4.63Z" },
      { r: "lift", y: -1, a: 0, o: [12, 6] },
    ],
    ["path", { d: "M6 10L18 10L18 19L6 19Z" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["path", { d: "M12 12.5L12.5 13L12 13.5L11.5 13Z" }, { r: "pop", d: 0.1, o: [12, 14] }],
    ["path", { d: "M7.5 9V8a4.5 4.5 0 0 1 9 0v1", fill: "none" }, { r: "lift", y: -1, a: 0, o: [12, 6] }],
    ["rect", { x: "5", y: "9", width: "14", height: "11", rx: "3", fill: "none" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["path", { d: "M7.5 9L16.5 9" }, { r: "press", a: 0.05, o: [12, 20] }, "cut"],
    ["path", { d: "M19 13L19 15.75" }, { r: "press", a: 0.05, o: [12, 20] }, "cut"],
    ["path", { d: "M5 15.75L5 13" }, { r: "press", a: 0.05, o: [12, 20] }, "cut"],
    ["path", { d: "M5 13H3v3M19 13h2v3" }, { r: "swing", a: 10, o: [12, 13] }, "line"],
    ["circle", { cx: "12", cy: "13", r: "1.5" }, { r: "pop", d: 0.1, o: [12, 14] }, "cut"],
    ["path", { d: "M12 14.5V17" }, { r: "pop", d: 0.1, o: [12, 14] }, "cut"],
  ],
});
