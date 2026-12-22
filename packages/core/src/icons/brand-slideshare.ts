import { icon } from "../icon.js";

// Drawn after Simple Icons "slideshare" (CC0-1.0). SlideShare is a trademark of its owner.
export const BrandSlideshare = icon("BrandSlideshare", "brand-slideshare", {
  nodes: [
    ["path", { d: "M3 12V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8" }],
    ["circle", { cx: "8.5", cy: "8.5", r: "2" }, { r: "bounce", y: -1, a: 1 }],
    ["circle", { cx: "15.5", cy: "8.5", r: "2" }, { r: "bounce", y: -1, a: 1, d: 0.1 }],
    ["path", { d: "M6 14v3.5a2.5 2.5 0 0 0 5 0V14" }, { r: "bounce", y: -1, a: 1 }],
    ["path", { d: "M13 14v3.5a2.5 2.5 0 0 0 5 0V14" }, { r: "bounce", y: -1, a: 1, d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8.5 7.5L9.13 7.75L9.5 8.5L9.25 9.13L8.5 9.5L7.88 9.25L7.5 8.5L7.75 7.88Z" }, { r: "bounce", y: -1, a: 1 }],
    ["path", { d: "M15.5 7.5L16.13 7.75L16.5 8.5L16.25 9.13L15.5 9.5L14.88 9.25L14.5 8.5L14.75 7.88Z" }, { r: "bounce", y: -1, a: 1, d: 0.1 }],
    ["path", { d: "M3 12V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8", fill: "none" }],
    ["circle", { cx: "8.5", cy: "8.5", r: "2", fill: "none" }, { r: "bounce", y: -1, a: 1 }],
    ["circle", { cx: "15.5", cy: "8.5", r: "2", fill: "none" }, { r: "bounce", y: -1, a: 1, d: 0.1 }],
    ["path", { d: "M6 14v3.5a2.5 2.5 0 0 0 5 0V14", fill: "none" }, { r: "bounce", y: -1, a: 1 }],
    ["path", { d: "M13 14v3.5a2.5 2.5 0 0 0 5 0V14", fill: "none" }, { r: "bounce", y: -1, a: 1, d: 0.1 }],
  ],
});
