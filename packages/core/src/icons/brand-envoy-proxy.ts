import { icon } from "../icon.js";

// Drawn after Simple Icons "envoyproxy" (CC0-1.0). Envoy Proxy is a trademark of its owner.
export const BrandEnvoyProxy = icon("BrandEnvoyProxy", "brand-envoy-proxy", {
  nodes: [
    ["polygon", { points: "15 4.5 20.63 7.75 20.63 14.25 15 17.5 9.37 14.25 9.37 7.75" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M15 11v6.5M15 11 9.4 7.75M15 11l5.6-3.25" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M8 11.5 5 13.2v3.5L8 18.5l3-1.7" }, { r: "slide", d: 0.08, x: 1, a: 1 }],
    ["path", { d: "M4 15.5 2.5 16.5v2" }, { r: "slide", d: 0.14, x: 1, a: 0.6 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M15 5.63L18.63 7.75L15 9.88L11.38 7.75Z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M10.38 9.5L14 11.63L14 15.75L10.38 13.63Z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M19.63 9.5L19.63 13.63L16 15.75L16 11.63Z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M8.38 12.38L8.38 14.5L8.5 14.75L8.88 15.13L10.38 16L8.5 17.13L7.88 17.25L6 16.13L6 13.75L6.63 13.5Z" }, { r: "slide", d: 0.08, x: 1, a: 1 }],
    ["polygon", { points: "15 4.5 20.63 7.75 20.63 14.25 15 17.5 9.37 14.25 9.37 7.75", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M11.66 15.57L9.37 14.25L9.37 11.5" }, { r: "slide", x: 1, a: 1.5 }, "cut"],
    ["path", { d: "M15 11v6.5M15 11 9.4 7.75M15 11l5.6-3.25" }, { r: "slide", x: 1, a: 1.5 }, "line"],
    ["path", { d: "M8 11.5 5 13.2v3.5L8 18.5l3-1.7", fill: "none" }, { r: "slide", d: 0.08, x: 1, a: 1 }],
    ["path", { d: "M5 15.45L5 15.95" }, { r: "slide", d: 0.08, x: 1, a: 1 }, "cut"],
    ["path", { d: "M4 15.5 2.5 16.5v2", fill: "none" }, { r: "slide", d: 0.14, x: 1, a: 0.6 }],
  ],
});
