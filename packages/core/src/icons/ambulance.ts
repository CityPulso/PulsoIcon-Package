import { icon } from "../icon.js";

export const Ambulance = icon("Ambulance", "ambulance", {
  nodes: [
    ["path", { d: "M10 10H6" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["path", { d: "M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["path", { d: "M8 8v4" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["path", { d: "M9 18h6" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["circle", { cx: "17", cy: "18", r: "2" }, { r: "spin", a: 360, o: [17, 18] }],
    ["circle", { cx: "7", cy: "18", r: "2" }, { r: "spin", a: 360, o: [7, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M3.88 5L12.13 5L12.5 5.13L12.88 5.5L13 5.88L13 17L9.88 17L9.38 16.13L8.88 15.63L8 15.13L7.63 15.13L7.5 15L6 15.13L5.13 15.63L4.63 16.13L4.13 17L3 17L3 5.88L3.13 5.5L3.5 5.13Z",
      },
      { r: "slide", x: 1, a: 1, o: [12, 11] },
    ],
    [
      "path",
      {
        d: "M15 9L16.38 9L16.5 9.13L16.5 9.38L17.38 10.88L17.63 11.63L17.88 11.88L18.13 12.5L18.5 12.88L21 13.75L21 17L19.88 17L19.38 16.13L18.88 15.63L18 15.13L17.63 15.13L17.5 15L16 15.13L15 15.75Z",
      },
      { r: "slide", x: 1, a: 1, o: [12, 11] },
    ],
    ["path", { d: "M10 10H6" }, { r: "slide", x: 1, a: 1, o: [12, 11] }, "cut"],
    ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["path", { d: "M14 17.5L14 8" }, { r: "slide", x: 1, a: 1, o: [12, 11] }, "cut"],
    [
      "path",
      { d: "M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14", fill: "none" },
      { r: "slide", x: 1, a: 1, o: [12, 11] },
    ],
    ["path", { d: "M8 8v4" }, { r: "slide", x: 1, a: 1, o: [12, 11] }, "cut"],
    ["path", { d: "M9 18h6", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["circle", { cx: "17", cy: "18", r: "2", fill: "none" }, { r: "spin", a: 360, o: [17, 18] }],
    ["circle", { cx: "7", cy: "18", r: "2", fill: "none" }, { r: "spin", a: 360, o: [7, 18] }],
  ],
});
