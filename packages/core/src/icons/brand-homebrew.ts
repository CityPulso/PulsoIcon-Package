import { icon } from "../icon.js";

// Drawn after Simple Icons "homebrew" (CC0-1.0). Homebrew is a trademark of its owner.

export const BrandHomebrew = icon("BrandHomebrew", "brand-homebrew", {
  svg: { r: "tilt", a: 8, o: [12, 21] },
  nodes: [
    ["path", { d: "M5.5 10v9a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-9" }],
    ["path", { d: "M16.5 11.5h1.5a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2h-1.5" }],
    ["path", { d: "M9 13.5v4.5M13 13.5v4.5" }],
    ["path", { d: "M5.5 10a2.2 2.2 0 0 1 .5-4.3 3 3 0 0 1 5-1.7 3 3 0 0 1 5 1.7 2.2 2.2 0 0 1 .5 4.3z" }, { r: "float", a: 1 }],
    ["path", { d: "M12 4V2.5" }, { r: "float", a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8.63 4.25L9.75 4.38L10.75 5L11.25 5L11.38 4.88L12.25 5L13 4.25L13.75 4.38L14.25 4.63L14.75 5.13L14.88 5.75L15.5 6.63L16.5 6.88L16.88 7.25L17 8.25L16.25 9L5.75 9L5 8.25L5.13 7.25L5.5 6.88L6.5 6.63L6.88 6.25L7.25 5.13L7.75 4.63Z",
      },
      { r: "float", a: 1 },
    ],
    ["path", { d: "M6.5 11L15.5 11L15.5 19.13L15.38 19.5L15 19.88L14.63 20L7.38 20L7 19.88L6.63 19.5L6.5 19.13Z" }],
    ["path", { d: "M5.5 10v9a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-9", fill: "none" }],
    ["path", { d: "M16.5 11.5h1.5a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2h-1.5" }, undefined, "line"],
    ["path", { d: "M9 13.5v4.5M13 13.5v4.5" }, undefined, "cut"],
    ["path", { d: "M5.5 10a2.2 2.2 0 0 1 .5-4.3 3 3 0 0 1 5-1.7 3 3 0 0 1 5 1.7 2.2 2.2 0 0 1 .5 4.3z", fill: "none" }, { r: "float", a: 1 }],
    ["path", { d: "M16.67 9.91L16.5 10L6 10" }, { r: "float", a: 1 }, "cut"],
    ["path", { d: "M12 4V2.5" }, { r: "float", a: 1 }, "line"],
  ],
});
