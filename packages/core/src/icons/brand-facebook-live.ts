import { icon } from "../icon.js";

// Drawn after Simple Icons "facebooklive" (CC0-1.0). Facebook Live is a trademark of its owner.
export const BrandFacebookLive = icon("BrandFacebookLive", "brand-facebook-live", {
  nodes: [
    ["circle", { cx: "8", cy: "12", r: "6" }, { r: "press", a: 0.06, o: [8, 12] }],
    ["path", { d: "M10 8.5h-.5A1.5 1.5 0 0 0 8 10v8" }, { r: "draw", d: 0.05, o: [9, 13] }],
    ["path", { d: "M6.5 12.5H10" }, { r: "draw", d: 0.12, o: [8, 12.5] }],
    ["path", { d: "M17 8.5a5 5 0 0 1 0 7" }, { r: "fade", d: 0.1, o: [17, 12] }],
    ["path", { d: "M19.8 5.7a9 9 0 0 1 0 12.6" }, { r: "fade", d: 0.2, o: [19.8, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8 7L8.13 7.13L9.38 7.25L10.13 7.5L8.88 7.5L8.13 7.88L7.38 8.63L7 9.38L7 11.5L6.25 11.5L5.5 12.25L5.5 12.75L6 13.38L6.25 13.5L7 13.5L7 16.75L6.63 16.75L5.88 16.5L5.13 15.88L4.75 15.75L4.25 15.25L4.13 14.88L3.38 13.88L3.25 12.75L3 12L3.13 11.88L3.38 10.13L4.13 9.13L4.25 8.75L4.75 8.25L5.13 8.13L6.13 7.38L7.25 7.25Z",
      },
      { r: "press", a: 0.06, o: [8, 12] },
    ],
    [
      "path",
      {
        d: "M10.88 8.13L11.25 8.25L11.75 8.75L11.88 9.13L12.63 10.13L12.75 11.25L13 12L12.75 12.75L12.75 13.38L12.5 14.13L11.88 14.88L11.75 15.25L11.25 15.75L10.88 15.88L9.88 16.63L9 16.75L9 13.5L10.25 13.5L11 12.75L11 12.25L10.5 11.63L10.25 11.5L9 11.5L9 9.88L9.38 9.5L10.25 9.5L10.5 9.38L11 8.75L11 8.25Z",
      },
      { r: "press", a: 0.06, o: [8, 12] },
    ],
    ["circle", { cx: "8", cy: "12", r: "6", fill: "none" }, { r: "press", a: 0.06, o: [8, 12] }],
    ["path", { d: "M10 8.5h-.5A1.5 1.5 0 0 0 8 10v8" }, { r: "draw", d: 0.05, o: [9, 13] }, "cut"],
    ["path", { d: "M6.5 12.5H10" }, { r: "draw", d: 0.12, o: [8, 12.5] }, "cut"],
    ["path", { d: "M17 8.5a5 5 0 0 1 0 7", fill: "none" }, { r: "fade", d: 0.1, o: [17, 12] }],
    ["path", { d: "M19.8 5.7a9 9 0 0 1 0 12.6", fill: "none" }, { r: "fade", d: 0.2, o: [19.8, 12] }],
  ],
});
