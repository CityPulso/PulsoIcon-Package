import { icon } from "../icon.js";

// Adapted from Tabler Icons "load-balancer" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LoadBalancer = icon("LoadBalancer", "load-balancer", {
  nodes: [
    ["path", { d: "M9 13a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "pulse", o: [12, 13] }],
    ["path", { d: "M11 20a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }],
    ["path", { d: "M12 16v3" }],
    ["path", { d: "M12 10v-7" }, { r: "slide", d: 0.1, y: -1, a: 1.5 }],
    ["path", { d: "M9 6l3 -3l3 3" }, { r: "slide", d: 0.1, y: -1, a: 1.5 }],
    ["path", { d: "M12 10v-7" }, { r: "slide", d: 0.1, y: -1, a: 1.5 }],
    ["path", { d: "M9 6l3 -3l3 3" }, { r: "slide", d: 0.1, y: -1, a: 1.5 }],
    ["path", { d: "M14.894 12.227l6.11 -2.224" }, { r: "slide", d: 0.1, x: 1, y: -0.35, a: 1.5 }],
    ["path", { d: "M17.159 8.21l3.845 1.793l-1.793 3.845" }, { r: "slide", d: 0.1, x: 1, y: -0.35, a: 1.5 }],
    ["path", { d: "M9.101 12.214l-6.075 -2.211" }, { r: "slide", d: 0.1, x: -1, y: -0.35, a: 1.5 }],
    ["path", { d: "M6.871 8.21l-3.845 1.793l1.793 3.845" }, { r: "slide", d: 0.1, x: -1, y: -0.35, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 11L13.13 11.38L13.63 11.88L14 13L13.63 14.13L13.13 14.63L12 15L10.88 14.63L10.38 14.13L10 13L10.38 11.88L10.88 11.38Z" }, { r: "pulse", o: [12, 13] }],
    ["path", { d: "M9 13a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "pulse", o: [12, 13] }],
    ["path", { d: "M11 20a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", fill: "none" }],
    ["path", { d: "M12 16v3", fill: "none" }],
    ["path", { d: "M12 10v-7", fill: "none" }, { r: "slide", d: 0.1, y: -1, a: 1.5 }],
    ["path", { d: "M9 6l3 -3l3 3", fill: "none" }, { r: "slide", d: 0.1, y: -1, a: 1.5 }],
    ["path", { d: "M12 10v-7", fill: "none" }, { r: "slide", d: 0.1, y: -1, a: 1.5 }],
    ["path", { d: "M9 6l3 -3l3 3", fill: "none" }, { r: "slide", d: 0.1, y: -1, a: 1.5 }],
    ["path", { d: "M14.894 12.227l6.11 -2.224", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: -0.35, a: 1.5 }],
    ["path", { d: "M17.159 8.21l3.845 1.793l-1.793 3.845", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: -0.35, a: 1.5 }],
    ["path", { d: "M9.101 12.214l-6.075 -2.211", fill: "none" }, { r: "slide", d: 0.1, x: -1, y: -0.35, a: 1.5 }],
    ["path", { d: "M6.871 8.21l-3.845 1.793l1.793 3.845", fill: "none" }, { r: "slide", d: 0.1, x: -1, y: -0.35, a: 1.5 }],
  ],
});
