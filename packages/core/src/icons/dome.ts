import { icon } from "../icon.js";

export const Dome = icon("Dome", "dome", {
  nodes: [
    ["path", { d: "M10 21v-3a2 2 0 014 0v3" }, { r: "grow", d: 0.2, o: [12, 21] }],
    ["path", { d: "M12 2v2" }, { r: "grow", d: 0.05, o: [12, 4] }],
    ["path", { d: "M18 12v9" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2v-6a1 1 0 011-1h18a1 1 0 011 1z" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M4 12a8 8 0 0116 0" }, { r: "lift", o: [12, 8] }],
    ["path", { d: "M6 12v9" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 5L12.13 5.13L12.63 5.13L14 5.5L14.63 5.5L15.75 6.38L16.88 7L18.5 9.38L18.5 10L18.63 10.13L18.75 11L5.25 11L5.38 10.13L5.5 10L5.5 9.38L7.13 7L8.25 6.38L9.38 5.5L10 5.5L10.13 5.38L10.63 5.38Z",
      },
      { r: "lift", o: [12, 8] },
    ],
    ["path", { d: "M3 13L5 13L5 20L3.88 20L3.5 19.88L3.13 19.5L3 19.13Z" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    [
      "path",
      {
        d: "M7 13L17 13L17 20L15 20L15 17.5L14.88 17.38L14.88 17L14.38 16.13L13.88 15.63L13 15.13L12.63 15.13L12.5 15L11 15.13L10.13 15.63L9.63 16.13L9.13 17L9.13 17.38L9 17.5L9 20L7 20Z",
      },
      { r: "grow", d: 0.2, o: [12, 21] },
    ],
    ["path", { d: "M19 13L21 13L21 19.13L20.88 19.5L20.5 19.88L20.13 20L19 20Z" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M10 21v-3a2 2 0 014 0v3", fill: "none" }, { r: "grow", d: 0.2, o: [12, 21] }],
    ["path", { d: "M12 2v2", fill: "none" }, { r: "grow", d: 0.05, o: [12, 4] }],
    ["path", { d: "M18 12v9" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2v-6a1 1 0 011-1h18a1 1 0 011 1z", fill: "none" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M4.25 12L19.75 12" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M4 12a8 8 0 0116 0", fill: "none" }, { r: "lift", o: [12, 8] }],
    ["path", { d: "M6 12v9" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }, "cut"],
  ],
});
