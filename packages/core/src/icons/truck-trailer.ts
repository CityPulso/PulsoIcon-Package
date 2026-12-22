import { icon } from "../icon.js";

// Drawn after Phosphor Icons "truck-trailer" (MIT, Copyright (c) 2023 Phosphor Icons).

export const TruckTrailer = icon("TruckTrailer", "truck-trailer", {
  nodes: [
    ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["path", { d: "M12 18h3" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["path", { d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["circle", { cx: "4.5", cy: "18", r: "1.75" }, { r: "spin", a: 360, o: [4.5, 18] }],
    ["circle", { cx: "10", cy: "18", r: "1.75" }, { r: "spin", a: 360, o: [10, 18] }],
    ["circle", { cx: "17", cy: "18", r: "2" }, { r: "spin", a: 360, o: [17, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M15 9L17.5 9L20.88 13.13L21 13.38L21 17L19.88 17L19.38 16.13L18.88 15.63L18 15.13L17.63 15.13L17.5 15L16 15.13L15 15.75Z" },
      { r: "slide", x: 1, a: 1, o: [12, 11] },
    ],
    ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["path", { d: "M12 18h3", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["path", { d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 11] }],
    ["circle", { cx: "4.5", cy: "18", r: "1.75", fill: "none" }, { r: "spin", a: 360, o: [4.5, 18] }],
    ["circle", { cx: "10", cy: "18", r: "1.75", fill: "none" }, { r: "spin", a: 360, o: [10, 18] }],
    ["circle", { cx: "17", cy: "18", r: "2", fill: "none" }, { r: "spin", a: 360, o: [17, 18] }],
  ],
});
