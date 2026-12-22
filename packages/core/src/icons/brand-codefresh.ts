import { icon } from "../icon.js";

// Drawn after Simple Icons "codefresh" (CC0-1.0). Codefresh is a trademark of its owner.
export const BrandCodefresh = icon("BrandCodefresh", "brand-codefresh", {
  nodes: [
    ["path", { d: "M11.5 20C5 19.5 2.5 13 2.5 5c6 1 10 5.5 9 15z" }, { r: "sway", o: [11.5, 20] }],
    ["path", { d: "M5 8c2.5 3 5 7 6.5 12" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M12.5 15c1-5.5 4.5-9 9-9.5-.5 5.5-4 9-9 9.5z" }, { r: "sway", d: 0.1, o: [12.5, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M3.63 6.38L4.38 6.5L5.5 7.13L5.75 7.13L7.38 8.25L8.63 9.63L9.38 11.13L9.63 11.38L9.88 12.5L10.13 13L10.13 13.38L10.38 13.88L10.38 14.38L8.38 10.75L7.88 10.25L7.13 9L5.5 7.13L5.25 7L4.5 7.13L4 7.75L4 8.25L7.38 13L8.75 15.63L8.75 15.88L9.38 17L9.75 18.25L10 18.63L9.63 18.63L7.88 17.75L6.38 16.25L6.25 15.88L5.38 14.75L5.13 13.88L4.63 13L4.5 12.13L4 10.63L3.75 8.25L3.63 8.13Z",
      },
      { r: "sway", o: [11.5, 20] },
    ],
    [
      "path",
      { d: "M20.25 6.75L20.25 7.13L19.75 8.63L19.13 9.88L18.25 11.13L16.5 12.63L15.38 13.25L13.88 13.75L14 13.13L14.88 11.13L16.13 9.38L17.63 8L18.88 7.25L19.5 7.13Z" },
      { r: "sway", d: 0.1, o: [12.5, 15] },
    ],
    ["path", { d: "M11.5 20C5 19.5 2.5 13 2.5 5c6 1 10 5.5 9 15z", fill: "none" }, { r: "sway", o: [11.5, 20] }],
    ["path", { d: "M11.36 13.79L11.46 14.75" }, { r: "sway", o: [11.5, 20] }, "cut"],
    ["path", { d: "M5 8c2.5 3 5 7 6.5 12" }, { r: "draw", d: 0.1 }, "line"],
    ["path", { d: "M12.5 15c1-5.5 4.5-9 9-9.5-.5 5.5-4 9-9 9.5z", fill: "none" }, { r: "sway", d: 0.1, o: [12.5, 15] }],
  ],
});
