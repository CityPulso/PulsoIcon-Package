import { icon } from "../icon.js";

// Adapted from Iconoir "text-box" (MIT, Copyright (c) 2021 Luca Burgio).
export const TextBox = icon("TextBox", "text-box", {
  nodes: [
    ["path", { d: "M12 8L12 16M12 8H8M12 8H16" }, { r: "draw" }],
    ["path", { d: "M21 13.5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V13.5M21 10.5V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V10.5" }],
    ["path", { d: "M19.5 13.5V10.5H22.5V13.5H19.5Z" }, { r: "pop", d: 0.2, o: [21, 12] }],
    ["path", { d: "M1.5 13.5V10.5H4.5V13.5H1.5Z" }, { r: "pop", d: 0.2, o: [3, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.88 4L19.13 4L19.5 4.13L19.88 4.5L20 4.88L20 9.5L19.25 9.5L18.5 10.25L18.5 13.75L19 14.38L19.25 14.5L20 14.5L20 19.13L19.88 19.5L19.5 19.88L19.13 20L4.88 20L4.5 19.88L4.13 19.5L4 19.13L4 14.5L4.75 14.5L5.5 13.75L5.5 10.25L5 9.63L4.75 9.5L4 9.5L4 4.88L4.13 4.5L4.5 4.13Z",
      },
    ],
    ["path", { d: "M12 8L12 16M12 8H8M12 8H16" }, { r: "draw" }, "cut"],
    ["path", { d: "M21 13.5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V13.5M21 10.5V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V10.5", fill: "none" }],
    ["path", { d: "M19.5 13.5V10.5H22.5V13.5H19.5Z", fill: "none" }, { r: "pop", d: 0.2, o: [21, 12] }],
    ["path", { d: "M1.5 13.5V10.5H4.5V13.5H1.5Z", fill: "none" }, { r: "pop", d: 0.2, o: [3, 12] }],
  ],
});
