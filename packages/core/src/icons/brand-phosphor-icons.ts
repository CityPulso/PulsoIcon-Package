import { icon } from "../icon.js";

// Drawn after Simple Icons "phosphoricons" (MIT). Phosphor Icons is a trademark of its owner.

export const BrandPhosphorIcons = icon("BrandPhosphorIcons", "brand-phosphor-icons", {
  nodes: [
    ["path", { d: "M12 3v18" }, { r: "draw" }],
    ["path", { d: "M12 3h1.5a4.5 4.5 0 0 1 0 9H12" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M7 3h5v9H7zM7 3l5 9" }, { r: "draw", d: 0.24 }],
    ["path", { d: "M7 12h5v9a5 5 0 0 1-5-5z" }, { r: "draw", d: 0.36 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8.75 4L11 4L11 8.13Z" }, { r: "draw", d: 0.24 }],
    [
      "path",
      { d: "M13 4L14.75 4.25L15.63 4.75L16.25 5.38L16.63 6L16.88 7.38L17 7.5L16.88 7.63L16.75 8.75L16.25 9.63L15.63 10.25L15 10.63L13.63 10.88L13.5 11L13 11Z" },
      { r: "draw", d: 0.12 },
    ],
    ["path", { d: "M8 6.88L10.25 11L8 11Z" }, { r: "draw", d: 0.24 }],
    ["path", { d: "M8 13L11 13L11 19.88L9.88 19.38L9.38 19L8.63 18.13L8.25 17.38L8.13 16.5L8 16.38Z" }, { r: "draw", d: 0.36 }],
    ["path", { d: "M12 3v18", fill: "none" }, { r: "draw" }],
    ["path", { d: "M12 3.5L12 11.75" }, { r: "draw" }, "cut"],
    ["path", { d: "M12 3h1.5a4.5 4.5 0 0 1 0 9H12", fill: "none" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M7 3h5v9H7zM7 3l5 9", fill: "none" }, { r: "draw", d: 0.24 }],
    ["path", { d: "M12 3.5L12 11.75" }, { r: "draw", d: 0.24 }, "cut"],
    ["path", { d: "M11.75 12L7.5 12" }, { r: "draw", d: 0.24 }, "cut"],
    ["path", { d: "M7.6 4.07L11.4 10.93" }, { r: "draw", d: 0.24 }, "cut"],
    ["path", { d: "M7 12h5v9a5 5 0 0 1-5-5z", fill: "none" }, { r: "draw", d: 0.36 }],
    ["path", { d: "M7.5 12L11.75 12" }, { r: "draw", d: 0.36 }, "cut"],
  ],
});
