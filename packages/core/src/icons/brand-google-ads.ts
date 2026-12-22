import { icon } from "../icon.js";

// Drawn after Simple Icons "googleads" (CC0-1.0). Google Ads is a trademark of its owner.
export const BrandGoogleAds = icon("BrandGoogleAds", "brand-google-ads", {
  nodes: [
    ["path", { d: "M8.75 6.8L16.25 19.8A2.6 2.6 0 0 0 20.75 17.2L13.25 4.2A2.6 2.6 0 0 0 8.75 6.8Z" }, { r: "press", a: 0.06, o: [15, 12] }],
    ["path", { d: "M11.26 11.16 7.86 18.58A2.6 2.6 0 0 1 3.14 16.42L8.64 4.42" }, { r: "draw", d: 0.1, o: [7, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10.88 4L11.38 4L11.88 4.25L12.5 4.88L12.75 5.5L16.5 11.75L17.25 13.25L19.63 17.13L20 18.13L20 18.88L19.75 19.38L19.25 19.75L18.63 20L18.13 20L17.63 19.75L17 19.13L16.75 18.5L13 12.25L12.25 10.75L9.88 6.88L9.5 5.88L9.5 5.13L9.88 4.5Z",
      },
      { r: "press", a: 0.06, o: [15, 12] },
    ],
    [
      "path",
      { d: "M8.13 7.88L10.13 11.25L6.88 18.25L6.13 18.88L4.75 18.75L4.25 18.25L4 17.63L4.13 16.63L4.88 15.25L4.88 15L7.25 10L7.25 9.75L7.63 9.25Z" },
      { r: "draw", d: 0.1, o: [7, 12] },
    ],
    ["path", { d: "M8.75 6.8L16.25 19.8A2.6 2.6 0 0 0 20.75 17.2L13.25 4.2A2.6 2.6 0 0 0 8.75 6.8Z", fill: "none" }, { r: "press", a: 0.06, o: [15, 12] }],
    ["path", { d: "M8.75 6.8L11.82 12.13" }, { r: "press", a: 0.06, o: [15, 12] }, "cut"],
    ["path", { d: "M8.53 6.09L8.75 6.8" }, { r: "press", a: 0.06, o: [15, 12] }, "cut"],
    ["path", { d: "M11.26 11.16 7.86 18.58A2.6 2.6 0 0 1 3.14 16.42L8.64 4.42", fill: "none" }, { r: "draw", d: 0.1, o: [7, 12] }],
    ["path", { d: "M11.26 11.16L10.85 12.06" }, { r: "draw", d: 0.1, o: [7, 12] }, "cut"],
  ],
});
