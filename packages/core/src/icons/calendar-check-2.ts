import { icon } from "../icon.js";

export const CalendarCheck2 = icon("CalendarCheck2", "calendar-check-2", {
  nodes: [
    ["path", { d: "M 19 3 L 5 3" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M 21 13 L 21 5" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M 21 5 A2 2 0 0 0 19 3" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M 3 19 A2 2 0 0 0 5 21" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M 3 5 L 3 19" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M 5 3 A2 2 0 0 0 3 5" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "m16 19 2 2 4-4" }, { r: "draw", d: 0.15, o: [19, 19] }],
    ["path", { d: "M16 2v3" }, { r: "lift", o: [12, 3.5] }],
    ["path", { d: "M3 9h18" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M5 21 L12.5 21" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M8 2v3" }, { r: "lift", d: 0.06, o: [12, 3.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.88 4L7 4L7 5.25L7.75 6L8.25 6L8.88 5.5L9 5.25L9 4L15 4L15 5.25L15.75 6L16.25 6L16.88 5.5L17 5.25L17 4L19.13 4L19.5 4.13L19.88 4.5L20 4.88L20 8L4 8L4 4.88L4.13 4.5L4.5 4.13Z",
      },
      { r: "press", a: 0.04, o: [12, 12] },
    ],
    ["path", { d: "M 19 3 L 5 3", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M 21 13 L 21 5", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M 21 5 A2 2 0 0 0 19 3", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M 3 19 A2 2 0 0 0 5 21", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M 3 5 L 3 19", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M 5 3 A2 2 0 0 0 3 5", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "m16 19 2 2 4-4", fill: "none" }, { r: "draw", d: 0.15, o: [19, 19] }],
    ["path", { d: "M16 2v3" }, { r: "lift", o: [12, 3.5] }, "line"],
    ["path", { d: "M3 9h18", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M5 21 L12.5 21", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M8 2v3" }, { r: "lift", d: 0.06, o: [12, 3.5] }, "line"],
  ],
});
