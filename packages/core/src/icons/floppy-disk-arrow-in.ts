import { icon } from "../icon.js";

// Adapted from Iconoir "floppy-disk-arrow-in" (MIT, Copyright (c) 2021 Luca Burgio).
export const FloppyDiskArrowIn = icon("FloppyDiskArrowIn", "floppy-disk-arrow-in", {
  nodes: [
    [
      "path",
      {
        d: "M3 7.5V5C3 3.89543 3.89543 3 5 3H16.1716C16.702 3 17.2107 3.21071 17.5858 3.58579L20.4142 6.41421C20.7893 6.78929 21 7.29799 21 7.82843V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V16.5",
      },
    ],
    ["path", { d: "M6 21V17" }],
    ["path", { d: "M18 21V13.6C18 13.2686 17.7314 13 17.4 13H15" }],
    ["path", { d: "M16 3V8.4C16 8.73137 15.7314 9 15.4 9H13.5" }],
    ["path", { d: "M8 3V6" }],
    ["path", { d: "M1 12H12M12 12L9 9M12 12L9 15" }, { r: "slide", x: 1, y: 0 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    [
      "path",
      {
        d: "M3 7.5V5C3 3.89543 3.89543 3 5 3H16.1716C16.702 3 17.2107 3.21071 17.5858 3.58579L20.4142 6.41421C20.7893 6.78929 21 7.29799 21 7.82843V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V16.5",
        fill: "none",
      },
    ],
    ["path", { d: "M6 21V17", fill: "none" }],
    ["path", { d: "M18 21V13.6C18 13.2686 17.7314 13 17.4 13H15", fill: "none" }],
    ["path", { d: "M16 3V8.4C16 8.73137 15.7314 9 15.4 9H13.5", fill: "none" }],
    ["path", { d: "M8 3V6", fill: "none" }],
    ["path", { d: "M1 12H12M12 12L9 9M12 12L9 15", fill: "none" }, { r: "slide", x: 1, y: 0 }],
  ],
});
