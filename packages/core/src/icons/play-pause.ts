import { icon } from "../icon.js";

export const PlayPause = icon("PlayPause", "play-pause", {
  nodes: [
    ["path", { d: "M2 7.66a1.24 1.24 0 0 1 1.865-1.071l7.438 4.338a1.24 1.24 0 0 1 .002 2.144l-7.44 4.34A1.24 1.24 0 0 1 2 16.34z" }, { r: "pop", a: 0.25, o: [6.5, 12] }],
    ["path", { d: "M15 6v12" }, { r: "grow", d: 0.1, o: [15, 18] }],
    ["path", { d: "M20 6v12" }, { r: "grow", d: 0.18, o: [20, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3.13 7.5L3.5 7.5L9.13 10.88L10.63 11.63L10.88 11.88L10.88 12.13L3.5 16.5L3.13 16.5L3 16.38L3 7.63Z" }, { r: "pop", a: 0.25, o: [6.5, 12] }],
    [
      "path",
      { d: "M2 7.66a1.24 1.24 0 0 1 1.865-1.071l7.438 4.338a1.24 1.24 0 0 1 .002 2.144l-7.44 4.34A1.24 1.24 0 0 1 2 16.34z", fill: "none" },
      { r: "pop", a: 0.25, o: [6.5, 12] },
    ],
    ["path", { d: "M15 6v12", fill: "none" }, { r: "grow", d: 0.1, o: [15, 18] }],
    ["path", { d: "M20 6v12", fill: "none" }, { r: "grow", d: 0.18, o: [20, 18] }],
  ],
});
