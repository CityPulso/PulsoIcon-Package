import { icon } from "../icon.js";

export const Microphone2Ai = icon("Microphone2Ai", "microphone-2-ai", {
  nodes: [
    ["circle", { cx: "15", cy: "7.5", r: "4.5" }, { r: "tilt", a: 10, o: [5, 19] }],
    ["path", { d: "M11.5 10.3 3.9 18.1a1.5 1.5 0 0 0 2 2l7.8-7.6" }, { r: "tilt", a: 10, o: [5, 19] }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["path", { d: "M14 19h4" }, { r: "draw", d: 0.35, o: [16, 19] }],
    ["path", { d: "M21 15v6" }, { r: "draw", d: 0.45, o: [21, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M15 4L15.13 4.13L16.25 4.25L17.13 4.75L17.75 5.38L18.13 6L18.38 7.38L18.5 7.5L18.38 7.63L18.25 8.75L17.75 9.63L17.13 10.25L16.5 10.63L15.13 10.88L15 11L14.88 10.88L13.75 10.75L12.88 10.25L12.25 9.63L11.88 9L11.63 7.63L11.5 7.5L11.63 7.38L11.75 6.25L12.25 5.38L12.88 4.75L13.5 4.38L14.88 4.13Z",
      },
      { r: "tilt", a: 10, o: [5, 19] },
    ],
    ["path", { d: "M11.5 11.75L12.38 12.25L12.38 12.38L5.5 19.13L5.13 19.25L4.75 18.88L4.88 18.5Z" }, { r: "tilt", a: 10, o: [5, 19] }],
    ["circle", { cx: "15", cy: "7.5", r: "4.5", fill: "none" }, { r: "tilt", a: 10, o: [5, 19] }],
    ["path", { d: "M13.71 11.74L13.28 11.66L11.82 10.68L11.57 10.32" }, { r: "tilt", a: 10, o: [5, 19] }, "cut"],
    ["path", { d: "M11.5 10.3 3.9 18.1a1.5 1.5 0 0 0 2 2l7.8-7.6", fill: "none" }, { r: "tilt", a: 10, o: [5, 19] }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4", fill: "none" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["path", { d: "M14 19h4", fill: "none" }, { r: "draw", d: 0.35, o: [16, 19] }],
    ["path", { d: "M21 15v6", fill: "none" }, { r: "draw", d: 0.45, o: [21, 18] }],
  ],
});
