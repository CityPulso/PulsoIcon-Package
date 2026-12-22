import { icon } from "../icon.js";

// Adapted from Tabler Icons "send-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SendOff = icon("SendOff", "send-off", {
  nodes: [
    ["path", { d: "M10 14l2 -2m2 -2l7 -7" }, { r: "slide", x: 0.7, y: -0.7, a: 2, o: [14, 10] }],
    [
      "path",
      { d: "M10.718 6.713l10.282 -3.713l-3.715 10.289m-1.063 2.941l-1.722 4.77a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l4.772 -1.723" },
      { r: "slide", x: 0.7, y: -0.7, a: 2, o: [14, 10] },
    ],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M7.38 9L7.63 9L10.63 12L9.88 12.75L9.13 12.5L8.88 12.25L8.13 12L7.88 11.75L7.13 11.5L6.88 11.25L6.13 11L5.88 10.75L4.5 10.13L4.5 10L5.5 9.75L5.88 9.5Z" },
      { r: "slide", x: 0.7, y: -0.7, a: 2, o: [14, 10] },
    ],
    [
      "path",
      { d: "M12 13.38L15 16.38L14 19.5L13.88 19.5L13.5 18.88L13.5 18.63L13 17.88L13 17.63L12.5 16.88L12.5 16.63L12 15.88L12 15.63L11.25 14.25Z" },
      { r: "slide", x: 0.7, y: -0.7, a: 2, o: [14, 10] },
    ],
    ["path", { d: "M10 14l2 -2m2 -2l7 -7" }, { r: "slide", x: 0.7, y: -0.7, a: 2, o: [14, 10] }, "line"],
    [
      "path",
      { d: "M10.718 6.713l10.282 -3.713l-3.715 10.289m-1.063 2.941l-1.722 4.77a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l4.772 -1.723", fill: "none" },
      { r: "slide", x: 0.7, y: -0.7, a: 2, o: [14, 10] },
    ],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
