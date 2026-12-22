import { icon } from "../icon.js";

export const Hospital = icon("Hospital", "hospital", {
  nodes: [
    ["path", { d: "M12 7v4" }, { r: "spin", d: 0.1, a: 90, o: [12, 9] }],
    ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }, { r: "grow", d: 0.2, o: [12, 21] }],
    ["path", { d: "M14 9h-4" }, { r: "spin", d: 0.1, a: 90, o: [12, 9] }],
    ["path", { d: "M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16" }, { r: "press", a: 0.04, o: [12, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.88 4L16.13 4L16.5 4.13L16.88 4.5L17 4.88L17 20L15 20L15 17.5L14.88 17.38L14.88 17L14.38 16.13L13.88 15.63L13 15.13L12.63 15.13L12.5 15L11 15.13L10.13 15.63L9.63 16.13L9.13 17L9.13 17.38L9 17.5L9 20L7 20L7 4.88L7.13 4.5L7.5 4.13Z",
      },
      { r: "press", a: 0.04, o: [12, 21] },
    ],
    ["path", { d: "M3.88 9L5 9L5 20L3.88 20L3.5 19.88L3.13 19.5L3 19.13L3 9.88L3.13 9.5L3.5 9.13Z" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M19 12L20.13 12L20.5 12.13L20.88 12.5L21 12.88L21 19.13L20.88 19.5L20.5 19.88L20.13 20L19 20Z" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M12 7v4" }, { r: "spin", d: 0.1, a: 90, o: [12, 9] }, "cut"],
    ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", fill: "none" }, { r: "grow", d: 0.2, o: [12, 21] }],
    ["path", { d: "M14 9h-4" }, { r: "spin", d: 0.1, a: 90, o: [12, 9] }, "cut"],
    ["path", { d: "M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M18 20.5L18 11" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M6 8L6 20.5" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
  ],
});
