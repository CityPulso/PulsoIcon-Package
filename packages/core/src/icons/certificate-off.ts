import { icon } from "../icon.js";

// Adapted from Tabler Icons "certificate-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CertificateOff = icon("CertificateOff", "certificate-off", {
  nodes: [
    ["path", { d: "M12.876 12.881a3 3 0 0 0 4.243 4.243m.588 -3.42a3.012 3.012 0 0 0 -1.437 -1.423" }, { r: "spin", a: 180, o: [15, 15] }],
    ["path", { d: "M13 17.5v4.5l2 -1.5l2 1.5v-4.5" }, { r: "swing", d: 0.1, a: 8, o: [15, 17.5] }],
    ["path", { d: "M10 19h-5a2 2 0 0 1 -2 -2v-10c0 -1.1 .9 -2 2 -2m4 0h10a2 2 0 0 1 2 2v10" }],
    ["path", { d: "M6 9h3m4 0h5" }],
    ["path", { d: "M6 12h3" }],
    ["path", { d: "M6 15h2" }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13.13 14.5L15.5 16.88L15.13 16.88L15 17L13.88 16.63L13.38 16.13L13.13 15.63L13.13 15.13L13 15L13.13 14.88Z" }, { r: "spin", a: 180, o: [15, 15] }],
    ["path", { d: "M14 18.88L14.38 18.88L14.5 19L16 18.88L16 20L15.25 19.5L14.75 19.5L14 20Z" }, { r: "swing", d: 0.1, a: 8, o: [15, 17.5] }],
    ["path", { d: "M12.876 12.881a3 3 0 0 0 4.243 4.243m.588 -3.42a3.012 3.012 0 0 0 -1.437 -1.423", fill: "none" }, { r: "spin", a: 180, o: [15, 15] }],
    ["path", { d: "M13.46 17.51L13.85 17.77L15 18L16.15 17.77L16.53 17.51" }, { r: "spin", a: 180, o: [15, 15] }, "cut"],
    ["path", { d: "M13 17.5v4.5l2 -1.5l2 1.5v-4.5", fill: "none" }, { r: "swing", d: 0.1, a: 8, o: [15, 17.5] }],
    ["path", { d: "M17 18.75L17 18.25" }, { r: "swing", d: 0.1, a: 8, o: [15, 17.5] }, "cut"],
    ["path", { d: "M10 19h-5a2 2 0 0 1 -2 -2v-10c0 -1.1 .9 -2 2 -2m4 0h10a2 2 0 0 1 2 2v10", fill: "none" }],
    ["path", { d: "M6 9h3m4 0h5", fill: "none" }],
    ["path", { d: "M6 12h3", fill: "none" }],
    ["path", { d: "M6 15h2", fill: "none" }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
