import { icon } from "../icon.js";

// Drawn after Simple Icons "tradingview" (CC0-1.0). TradingView is a trademark of its owner.

export const BrandTradingview = icon("BrandTradingview", "brand-tradingview", {
  nodes: [
    ["path", { d: "M3 7h7v10H7v-7H3z" }, { r: "grow", o: [6, 17] }],
    ["circle", { cx: "13.5", cy: "9", r: "1.5" }, { r: "pop", d: 0.1, o: [13.5, 9] }],
    ["path", { d: "M17 7h4l-5 10h-4z" }, { r: "slide", d: 0.15, x: 0.5, y: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 8L9 8L9 16L8 16L8 9.75L7.88 9.5L7.25 9L4 9Z" }, { r: "grow", o: [6, 17] }],
    [
      "path",
      {
        d: "M17.63 8L19.38 8L19 8.63L19 8.88L18.75 9.13L18.5 9.88L18.25 10.13L18 10.88L17.75 11.13L17.5 11.88L17.25 12.13L17 12.88L16.75 13.13L16.5 13.88L16.25 14.13L16 14.88L15.5 15.63L15.5 15.88L15.38 16L13.63 16Z",
      },
      { r: "slide", d: 0.15, x: 0.5, y: -1, a: 1.5 },
    ],
    ["path", { d: "M3 7h7v10H7v-7H3z", fill: "none" }, { r: "grow", o: [6, 17] }],
    ["circle", { cx: "13.5", cy: "9", r: "1.5", fill: "none" }, { r: "pop", d: 0.1, o: [13.5, 9] }],
    ["path", { d: "M17 7h4l-5 10h-4z", fill: "none" }, { r: "slide", d: 0.15, x: 0.5, y: -1, a: 1.5 }],
    ["path", { d: "M14.89 11.22L16.11 8.78" }, { r: "slide", d: 0.15, x: 0.5, y: -1, a: 1.5 }, "cut"],
  ],
});
