import { icon } from "../icon.js";

// Adapted from Iconoir "cpu-warning" (MIT, Copyright (c) 2021 Luca Burgio).
export const CpuWarning = icon("CpuWarning", "cpu-warning", {
  nodes: [
    ["path", { d: "M19 2L19 6" }, { r: "pop", d: 0, o: [19, 4] }],
    ["path", { d: "M19 10.01L19.01 9.99889" }, { r: "pop", d: 0.15, o: [19, 10] }],
    ["path", { d: "M16 14V15.4C16 15.7314 15.7314 16 15.4 16H8.6C8.26863 16 8 15.7314 8 15.4V8.6C8 8.26863 8.26863 8 8.6 8H14" }],
    ["path", { d: "M20 14V19.4C20 19.7314 19.7314 20 19.4 20H4.6C4.26863 20 4 19.7314 4 19.4V4.6C4 4.26863 4.26863 4 4.6 4H14" }],
    ["path", { d: "M20 17H22" }],
    ["path", { d: "M17 20V22" }],
    ["path", { d: "M12 20V22" }],
    ["path", { d: "M7 20V22" }],
    ["path", { d: "M4 17H2" }],
    ["path", { d: "M4 12H2" }],
    ["path", { d: "M4 7H2" }],
    ["path", { d: "M12 4V2" }],
    ["path", { d: "M7 4V2" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M15 4.25L15.88 4.25L15.88 7L16 7.38L14.88 7.63L14.25 7L8.13 7L7.25 7.63L7 8.13L7 15.88L7.25 16.38L8.13 17L15.88 17L16.38 16.75L17 15.88L17 13.75L16.25 13L15.75 13L15.13 13.5L15 13.75L15 15L9 15L9 9L14.25 9L14.88 8.5L15 8L16.13 7.75L16.25 8.13L16.88 8.75L17.38 9L18.63 9.13L18 9.75L18 10.25L18.5 10.88L19.25 11L19.88 10.38L19.88 13L19.5 13.13L19 13.75L19 19L5 19L5 5L14.25 5Z",
      },
    ],
    ["path", { d: "M19 10.01L19.01 9.99889", fill: "none" }, { r: "pop", d: 0.15, o: [19, 10] }],
    ["path", { d: "M16 14V15.4C16 15.7314 15.7314 16 15.4 16H8.6C8.26863 16 8 15.7314 8 15.4V8.6C8 8.26863 8.26863 8 8.6 8H14" }, undefined, "cut"],
    ["path", { d: "M20 14V19.4C20 19.7314 19.7314 20 19.4 20H4.6C4.26863 20 4 19.7314 4 19.4V4.6C4 4.26863 4.26863 4 4.6 4H14", fill: "none" }],
    ["path", { d: "M20 17H22", fill: "none" }],
    ["path", { d: "M17 20V22", fill: "none" }],
    ["path", { d: "M12 20V22", fill: "none" }],
    ["path", { d: "M7 20V22", fill: "none" }],
    ["path", { d: "M4 17H2", fill: "none" }],
    ["path", { d: "M4 12H2", fill: "none" }],
    ["path", { d: "M4 7H2", fill: "none" }],
    ["path", { d: "M12 4V2", fill: "none" }],
    ["path", { d: "M7 4V2", fill: "none" }],
    ["path", { d: "M19 2L19 6", fill: "none" }, { r: "pop", d: 0, o: [19, 4] }],
  ],
});
