import { icon } from "../icon.js";

// Drawn after Phosphor Icons "hourglass-medium" (MIT, Copyright (c) 2023 Phosphor Icons).
export const HourglassMedium = icon("HourglassMedium", "hourglass-medium", {
  nodes: [
    ["path", { d: "M5 22h14" }],
    ["path", { d: "M5 2h14" }],
    ["path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" }],
    ["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" }],
    ["path", { d: "M8.5 8.5h7" }, { r: "slide", y: 1, a: 1.5, o: [12, 8.5] }],
    ["path", { d: "M8 18.5h8" }, { r: "slide", y: -1, a: 1, o: [12, 18.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8 3L16 3L16 6.38L15.75 6.88L15.13 7.5L8.88 7.5L8.25 6.88L8 6.38Z" }],
    ["path", { d: "M12 13.38L15.75 17.13L15.88 17.5L8.13 17.5L8.25 17.13Z" }],
    ["path", { d: "M8 19.5L16 19.5L16 21L8 21Z" }],
    ["path", { d: "M5 22h14", fill: "none" }],
    ["path", { d: "M5 2h14", fill: "none" }],
    ["path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22", fill: "none" }],
    ["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2", fill: "none" }],
    ["path", { d: "M8.5 8.5h7", fill: "none" }, { r: "slide", y: 1, a: 1.5, o: [12, 8.5] }],
    ["path", { d: "M9.25 8.5L10.25 8.5" }, { r: "slide", y: 1, a: 1.5, o: [12, 8.5] }, "cut"],
    ["path", { d: "M13.75 8.5L14.75 8.5" }, { r: "slide", y: 1, a: 1.5, o: [12, 8.5] }, "cut"],
    ["path", { d: "M8 18.5h8" }, { r: "slide", y: -1, a: 1, o: [12, 18.5] }, "cut"],
  ],
});
