import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-nuxt" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandNuxt = icon("BrandNuxt", "brand-nuxt", {
  nodes: [
    ["path", { d: "M12.146 8.583l-1.3 -2.09a1.046 1.046 0 0 0 -1.786 .017l-5.91 9.908a1.046 1.046 0 0 0 .897 1.582h3.913" }, { r: "draw" }],
    [
      "path",
      { d: "M20.043 18c.743 0 1.201 -.843 .82 -1.505l-4.044 -7.013a.936 .936 0 0 0 -1.638 0l-4.043 7.013c-.382 .662 .076 1.505 .819 1.505h8.086" },
      { r: "bounce", d: 0.15, y: -1, a: 1.5 },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M16 10L17.25 12.13L17.38 12.63L20 17L12 17L14.63 12.63Z" }, { r: "bounce", d: 0.15, y: -1, a: 1.5 }],
    ["path", { d: "M12.146 8.583l-1.3 -2.09a1.046 1.046 0 0 0 -1.786 .017l-5.91 9.908a1.046 1.046 0 0 0 .897 1.582h3.913", fill: "none" }, { r: "draw" }],
    [
      "path",
      { d: "M20.043 18c.743 0 1.201 -.843 .82 -1.505l-4.044 -7.013a.936 .936 0 0 0 -1.638 0l-4.043 7.013c-.382 .662 .076 1.505 .819 1.505h8.086", fill: "none" },
      { r: "bounce", d: 0.15, y: -1, a: 1.5 },
    ],
  ],
});
