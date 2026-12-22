import { icon } from "../icon.js";

export const Command = icon("Command", "command", {
  nodes: [["path", { d: "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" }, { r: "spin", a: 90, o: [12, 12] }]],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.5 4.13L6.75 4.25L7.63 4.88L8 6.13L8 8L6.13 8L6 7.88L5.63 7.88L4.88 7.63L4.38 7L4.13 6.38L4.13 5.5L4.63 4.63Z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M17.63 4.13L18.5 4.13L19.38 4.63L19.88 5.5L19.75 6.75L19.13 7.63L17.88 8L16 8L16 6.13L16.38 4.88L17 4.38Z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M10 10L14 10L14 14L10 14Z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M6.13 16L8 16L8 17.88L7.63 19.13L6.75 19.75L5.5 19.88L4.63 19.38L4.38 19L4.13 18.5L4.13 17.63L4.38 17L4.88 16.38Z" }, { r: "spin", a: 90, o: [12, 12] }],
    [
      "path",
      { d: "M16 16L17.88 16L19.13 16.38L19.63 17L19.88 17.63L19.88 18.5L19.38 19.38L18.5 19.88L17.63 19.88L17 19.63L16.38 19.13L16 17.88Z" },
      { r: "spin", a: 90, o: [12, 12] },
    ],
    ["path", { d: "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3", fill: "none" }, { r: "spin", a: 90, o: [12, 12] }],
  ],
});
