import { icon } from "../icon.js";

// Adapted from Tabler Icons "trophy-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TrophyOff = icon("TrophyOff", "trophy-off", {
  nodes: [
    ["path", { d: "M8 21h8" }, { r: "press", o: [12, 21] }],
    ["path", { d: "M12 17v4" }, { r: "press", o: [12, 21] }],
    ["path", { d: "M8 4h9" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M17 4v8c0 .31 -.028 .612 -.082 .905m-1.384 2.632a5 5 0 0 1 -8.534 -3.537v-5" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M3 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M17 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 8L5.63 8.25L6 9L5.75 9.63L5 10L4.38 9.75L4 9L4.25 8.38Z" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M19 8L19.63 8.25L20 9L19.75 9.63L19 10L18.38 9.75L18 9L18.25 8.38Z" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M8 9.38L14 15.38L13.88 15.5L13 15.88L11.63 16L10.13 15.5L9 14.63L8.63 14.13L8.13 13L8.13 12.25L8 12.13Z" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M8 21h8", fill: "none" }, { r: "press", o: [12, 21] }],
    ["path", { d: "M12 17v4" }, { r: "press", o: [12, 21] }, "line"],
    ["path", { d: "M8 4h9", fill: "none" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M17 4v8c0 .31 -.028 .612 -.082 .905m-1.384 2.632a5 5 0 0 1 -8.534 -3.537v-5", fill: "none" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M7 11L7 7.75" }, { r: "wobble", o: [12, 17] }, "cut"],
    ["path", { d: "M3 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M6.09 10.63L6.41 10.41L6.85 9.77L7 9L6.89 8.43L6.85 8.23L6.41 7.59L5.77 7.15L5.38 7.08" }, { r: "wobble", o: [12, 17] }, "cut"],
    ["path", { d: "M17 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "wobble", o: [12, 17] }],
    ["path", { d: "M17.48 10.25L17.59 10.41L17.91 10.63" }, { r: "wobble", o: [12, 17] }, "cut"],
    ["path", { d: "M17.91 7.37L17.59 7.59L17.48 7.75" }, { r: "wobble", o: [12, 17] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
