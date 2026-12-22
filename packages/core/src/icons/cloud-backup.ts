import { icon } from "../icon.js";

export const CloudBackup = icon("CloudBackup", "cloud-backup", {
  nodes: [
    ["path", { d: "M21 15.251A4.5 4.5 0 0 0 17.5 8h-1.79A7 7 0 1 0 3 13.607" }, { r: "float", a: 1, o: [11.972, 9.13] }],
    ["path", { d: "M7 11v4h4" }, { r: "spin", d: 0.05, a: -360, o: [12, 15] }],
    ["path", { d: "M8 19a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5 4.82 4.82 0 0 0-3.41 1.41L7 15" }, { r: "spin", d: 0.05, a: -360, o: [12, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8.5 4.13L9.5 4.13L9.63 4.25L10.13 4.25L10.25 4.38L11.63 4.63L13.63 6.25L14.13 7.38L14.5 7.88L6 7.88L5.88 8L5.38 8L4.88 8.25L4.25 8.88L4 9.38L4 9.88L3.88 10L3.88 13.13L3.13 10.88L3.25 8.38L3.63 7.63L3.88 7.38L4.38 6.25L5.88 5L6.63 4.5L7.13 4.5Z",
      },
      { r: "float", a: 1, o: [11.972, 9.13] },
    ],
    ["path", { d: "M21 15.251A4.5 4.5 0 0 0 17.5 8h-1.79A7 7 0 1 0 3 13.607", fill: "none" }, { r: "float", a: 1, o: [11.972, 9.13] }],
    ["path", { d: "M7 11v4h4", fill: "none" }, { r: "spin", d: 0.05, a: -360, o: [12, 15] }],
    ["path", { d: "M8 19a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5 4.82 4.82 0 0 0-3.41 1.41L7 15", fill: "none" }, { r: "spin", d: 0.05, a: -360, o: [12, 15] }],
  ],
});
