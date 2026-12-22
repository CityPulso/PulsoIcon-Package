import { icon } from "../icon.js";

export const BrandMicrosoftAdmin = icon("BrandMicrosoftAdmin", "brand-microsoft-admin", {
  nodes: [
    ["rect", { x: "3", y: "3", width: "7.5", height: "7.5" }],
    ["rect", { x: "13.5", y: "3", width: "7.5", height: "7.5" }],
    ["rect", { x: "3", y: "13.5", width: "7.5", height: "7.5" }],
    ["circle", { cx: "17.25", cy: "17.25", r: "2" }, { r: "spin", a: 360, o: [17.25, 17.25] }],
    [
      "path",
      { d: "M17.25 13v1.25M17.25 20.25v1.25M13 17.25h1.25M20.25 17.25h1.25M14.25 14.25l.9.9M19.35 19.35l.9.9M14.25 20.25l.9-.9M19.35 15.15l.9-.9" },
      { r: "spin", a: 360, o: [17.25, 17.25] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 4L9.5 4L9.5 9.5L4 9.5Z" }],
    ["path", { d: "M14.5 4L20 4L20 9.5L14.5 9.5Z" }],
    ["path", { d: "M4 14.5L9.5 14.5L9.5 20L4 20Z" }],
    ["path", { d: "M17.25 16.25L17.88 16.5L18.25 17.25L18 17.88L17.25 18.25L16.63 18L16.25 17.25L16.5 16.63Z" }, { r: "spin", a: 360, o: [17.25, 17.25] }],
    ["rect", { x: "3", y: "3", width: "7.5", height: "7.5", fill: "none" }],
    ["rect", { x: "13.5", y: "3", width: "7.5", height: "7.5", fill: "none" }],
    ["rect", { x: "3", y: "13.5", width: "7.5", height: "7.5", fill: "none" }],
    ["circle", { cx: "17.25", cy: "17.25", r: "2", fill: "none" }, { r: "spin", a: 360, o: [17.25, 17.25] }],
    [
      "path",
      { d: "M17.25 13v1.25M17.25 20.25v1.25M13 17.25h1.25M20.25 17.25h1.25M14.25 14.25l.9.9M19.35 19.35l.9.9M14.25 20.25l.9-.9M19.35 15.15l.9-.9", fill: "none" },
      { r: "spin", a: 360, o: [17.25, 17.25] },
    ],
  ],
});
