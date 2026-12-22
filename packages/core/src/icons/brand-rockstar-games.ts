import { icon } from "../icon.js";

// Drawn after Simple Icons "rockstargames" (CC0-1.0). Rockstar Games is a trademark of its owner.

export const BrandRockstarGames = icon("BrandRockstarGames", "brand-rockstar-games", {
  nodes: [
    ["path", { d: "M3.5 17 6 4h5a3.5 3.5 0 0 1 0 7H7.5M10 11l1 5" }, { r: "draw" }],
    [
      "polygon",
      { points: "16.5 10.5 17.73 13.8 21.26 13.95 18.5 16.15 19.44 19.55 16.5 17.6 13.56 19.55 14.5 16.15 11.74 13.95 15.27 13.8" },
      { r: "twinkle", d: 0.2, o: [16.5, 15.5] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M16.5 13.38L16.75 14.13L17.25 14.63L17.88 14.88L18.5 14.88L17.5 15.88L17.5 16.5L17.75 17.25L16.88 16.63L16.13 16.63L15.25 17.25L15.5 16.5L15.5 15.88L14.5 14.88L15.13 14.88L15.75 14.63L16.25 14.13Z",
      },
      { r: "twinkle", d: 0.2, o: [16.5, 15.5] },
    ],
    ["path", { d: "M3.5 17 6 4h5a3.5 3.5 0 0 1 0 7H7.5M10 11l1 5", fill: "none" }, { r: "draw" }],
    [
      "polygon",
      { points: "16.5 10.5 17.73 13.8 21.26 13.95 18.5 16.15 19.44 19.55 16.5 17.6 13.56 19.55 14.5 16.15 11.74 13.95 15.27 13.8", fill: "none" },
      { r: "twinkle", d: 0.2, o: [16.5, 15.5] },
    ],
  ],
});
