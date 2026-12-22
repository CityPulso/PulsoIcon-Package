import { icon } from "../icon.js";

// Drawn after Simple Icons "googletranslate" (CC0-1.0). Google Translate is a trademark of its owner.

export const BrandGoogleTranslate = icon("BrandGoogleTranslate", "brand-google-translate", {
  nodes: [
    ["path", { d: "M14 7.5h6.5A1.5 1.5 0 0 1 22 9v10.5a1.5 1.5 0 0 1-1.5 1.5H12l1.5-5" }, { r: "slide", x: 1, y: 1, a: 0.8 }],
    ["rect", { x: "2", y: "3", width: "12", height: "13", rx: "1.5" }, { r: "slide", x: -1, y: -1, a: 0.8 }],
    ["path", { d: "M10.1 7.4A3 3 0 1 0 11 9.5h-3" }, { r: "redraw", d: 0.1, o: [8, 9.5] }],
    ["path", { d: "M16 12h4.5M18.25 11v1M16.75 12.25c.5 2.5 2 4.3 3.75 5M19.75 12.25c-.5 2.5-2 4.3-3.75 5" }, { r: "pop", d: 0.2, o: [18.25, 14.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3 4L13 4L13 15L3 15Z" }, { r: "slide", x: -1, y: -1, a: 0.8 }],
    [
      "path",
      {
        d: "M15 8.5L20.63 8.5L21 8.88L21 11.13L20.75 11L19.25 11L19.13 10.5L18.75 10.13L18 10L17.38 10.5L17.25 11L15.75 11L15 11.75L15.13 12.5L15.5 12.88L15.88 13L16.25 14.25L16.88 15.25L16.88 15.5L16.63 15.75L15.88 16.13L15.13 16.75L15 17L15.13 17.75L15.75 18.25L16.38 18.25L17.5 17.63L18.25 17L18.63 17.38L20.13 18.25L21 18.13L21 19.63L20.63 20L13.38 20L14.25 17L15 16.25Z",
      },
      { r: "slide", x: 1, y: 1, a: 0.8 },
    ],
    ["path", { d: "M14 7.5h6.5A1.5 1.5 0 0 1 22 9v10.5a1.5 1.5 0 0 1-1.5 1.5H12l1.5-5", fill: "none" }, { r: "slide", x: 1, y: 1, a: 0.8 }],
    ["rect", { x: "2", y: "3", width: "12", height: "13", rx: "1.5", fill: "none" }, { r: "slide", x: -1, y: -1, a: 0.8 }],
    ["path", { d: "M14 7.5L14 16L13 16" }, { r: "slide", x: -1, y: -1, a: 0.8 }, "cut"],
    ["path", { d: "M10.1 7.4A3 3 0 1 0 11 9.5h-3" }, { r: "redraw", d: 0.1, o: [8, 9.5] }, "cut"],
    ["path", { d: "M16 12h4.5M18.25 11v1M16.75 12.25c.5 2.5 2 4.3 3.75 5M19.75 12.25c-.5 2.5-2 4.3-3.75 5", fill: "none" }, { r: "pop", d: 0.2, o: [18.25, 14.5] }],
    ["path", { d: "M16 12L17.25 12" }, { r: "pop", d: 0.2, o: [18.25, 14.5] }, "cut"],
    ["path", { d: "M18.25 11L18.25 11.5" }, { r: "pop", d: 0.2, o: [18.25, 14.5] }, "cut"],
    ["path", { d: "M17.69 14.75L18.29 15.57" }, { r: "pop", d: 0.2, o: [18.25, 14.5] }, "cut"],
    ["path", { d: "M18.21 15.57L17.25 16.53L16.64 16.94L16 17.25" }, { r: "pop", d: 0.2, o: [18.25, 14.5] }, "cut"],
  ],
});
