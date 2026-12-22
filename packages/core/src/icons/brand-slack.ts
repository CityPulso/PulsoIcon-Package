import { icon } from "../icon.js";

export const BrandSlack = icon("BrandSlack", "brand-slack", {
  svg: { r: "spin", a: 90 },
  nodes: [
    ["rect", { x: "13", y: "2", width: "3", height: "8", rx: "1.5" }],
    ["path", { d: "M19 8.5V10h1.5A1.5 1.5 0 1 0 19 8.5" }],
    ["rect", { x: "8", y: "14", width: "3", height: "8", rx: "1.5" }],
    ["path", { d: "M5 15.5V14H3.5A1.5 1.5 0 1 0 5 15.5" }],
    ["rect", { x: "14", y: "13", width: "8", height: "3", rx: "1.5" }],
    ["path", { d: "M15.5 19H14v1.5a1.5 1.5 0 1 0 1.5-1.5" }],
    ["rect", { x: "2", y: "8", width: "8", height: "3", rx: "1.5" }],
    ["path", { d: "M8.5 5H10V3.5A1.5 1.5 0 1 0 8.5 5" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M14 3L15 3L15 9L14 9Z" }],
    ["path", { d: "M8.25 3.13L8.75 3.13L8.88 3.25L9 4L8.63 4L8.13 3.75L8.13 3.25Z" }],
    ["path", { d: "M20.25 8.13L20.75 8.13L20.88 8.25L20.88 8.75L20.38 9L20 9L20 8.63Z" }],
    ["path", { d: "M3 9L9 9L9 10L3 10Z" }],
    ["path", { d: "M15 14L21 14L21 15L15 15Z" }],
    ["path", { d: "M3.63 15L4 15L3.88 15.75L3.75 15.88L3.25 15.88L3.13 15.75L3.13 15.25Z" }],
    ["path", { d: "M9 15L10 15L10 21L9 21Z" }],
    ["path", { d: "M15 20L15.75 20.13L15.88 20.25L15.88 20.75L15.75 20.88L15.25 20.88L15 20.38Z" }],
    ["rect", { x: "13", y: "2", width: "3", height: "8", rx: "1.5", fill: "none" }],
    ["path", { d: "M19 8.5V10h1.5A1.5 1.5 0 1 0 19 8.5", fill: "none" }],
    ["rect", { x: "8", y: "14", width: "3", height: "8", rx: "1.5", fill: "none" }],
    ["path", { d: "M5 15.5V14H3.5A1.5 1.5 0 1 0 5 15.5", fill: "none" }],
    ["rect", { x: "14", y: "13", width: "8", height: "3", rx: "1.5", fill: "none" }],
    ["path", { d: "M15.5 19H14v1.5a1.5 1.5 0 1 0 1.5-1.5", fill: "none" }],
    ["rect", { x: "2", y: "8", width: "8", height: "3", rx: "1.5", fill: "none" }],
    ["path", { d: "M8.5 5H10V3.5A1.5 1.5 0 1 0 8.5 5", fill: "none" }],
  ],
});
