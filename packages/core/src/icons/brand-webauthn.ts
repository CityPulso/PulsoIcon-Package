import { icon } from "../icon.js";

// Drawn after Simple Icons "webauthn" (CC0-1.0). WebAuthn is a trademark of its owner.
export const BrandWebauthn = icon("BrandWebauthn", "brand-webauthn", {
  nodes: [
    ["circle", { cx: "16", cy: "12", r: "6" }],
    ["path", { d: "M16 6c-1.6 1.6-2.5 3.7-2.5 6s.9 4.4 2.5 6c1.6-1.6 2.5-3.7 2.5-6S17.6 7.6 16 6" }, { r: "flip", o: [16, 12] }],
    ["circle", { cx: "4", cy: "12", r: "2" }, { r: "slide", x: 1, o: [7, 12] }],
    ["path", { d: "M6 12h7M9 12v2" }, { r: "slide", x: 1, o: [7, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M16 7.5L16.88 9L17.25 10L17.25 10.5L17.5 11.25L17.5 12.75L17.38 12.88L17.25 14L16.88 15L16 16.5L15.13 15L14.75 14L14.75 13.5L14.5 12.75L14.5 11.25L14.63 11.13L14.75 10L15.13 9Z",
      },
      { r: "flip", o: [16, 12] },
    ],
    ["path", { d: "M13.38 7.88L12.75 9.5L12.5 11L11.25 11L11.38 10.13L12.13 9.13L12.25 8.75Z" }],
    [
      "path",
      {
        d: "M18.63 7.88L19.75 8.75L19.88 9.13L20.5 9.88L20.75 10.63L20.88 11.88L21 12L20.88 12.13L20.75 13.38L20.5 14.13L19.88 14.88L19.75 15.25L18.63 16.13L19.25 14.5L19.25 14L19.5 13.25L19.5 10.75L19.38 10.63L19.25 9.5Z",
      },
    ],
    ["path", { d: "M4 11L4.63 11.25L5 12L4.75 12.63L4 13L3.38 12.75L3 12L3.25 11.38Z" }, { r: "slide", x: 1, o: [7, 12] }],
    ["path", { d: "M11.25 13L12.5 13L12.75 14.5L13.38 16.13L12.25 15.25L12.13 14.88L11.38 13.88Z" }],
    ["circle", { cx: "16", cy: "12", r: "6", fill: "none" }],
    ["path", { d: "M10.27 13.38L10.09 12.46" }, undefined, "cut"],
    ["path", { d: "M16 6c-1.6 1.6-2.5 3.7-2.5 6s.9 4.4 2.5 6c1.6-1.6 2.5-3.7 2.5-6S17.6 7.6 16 6" }, { r: "flip", o: [16, 12] }, "line"],
    ["circle", { cx: "4", cy: "12", r: "2", fill: "none" }, { r: "slide", x: 1, o: [7, 12] }],
    ["path", { d: "M6 12h7M9 12v2" }, { r: "slide", x: 1, o: [7, 12] }, "line"],
  ],
});
