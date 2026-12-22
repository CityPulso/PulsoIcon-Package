import { icon } from "../icon.js";

export const BellSnooze = icon("BellSnooze", "bell-snooze", {
  nodes: [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }, { r: "swing", a: 8, o: [12, 3] }],
    ["path", { d: "M15 2.804A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }, { r: "swing", a: 8, o: [12, 3] }],
    ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.531-.548-1.075-1.109-1.537-1.873" }, { r: "swing", a: 8, o: [12, 3] }],
    ["path", { d: "M17 6h4l-4 4.5h4" }, { r: "float", d: 0.15, a: 1.5, o: [19, 8.25] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.88 3L13 3.13L14.38 3.63L14 4.38L14 4.88L13.88 5L13.88 11.5L14.25 12.63L14.88 13.25L15.38 13.5L15.88 13.5L16 13.63L18.25 13.63L18.75 14.63L20 16L4 16L5.38 14.5L6 13.5L6.25 12.63L6.5 12.25L6.75 11.38L6.75 10.75L6.88 10.63L6.88 9.75L7 9.63L7.13 7L7.75 5.38L9.38 3.75L10.5 3.25L11.75 3.13Z",
      },
      { r: "swing", a: 8, o: [12, 3] },
    ],
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", fill: "none" }, { r: "swing", a: 8, o: [12, 3] }],
    ["path", { d: "M15 2.804A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326", fill: "none" }, { r: "swing", a: 8, o: [12, 3] }],
    ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.531-.548-1.075-1.109-1.537-1.873", fill: "none" }, { r: "swing", a: 8, o: [12, 3] }],
    ["path", { d: "M17 6h4l-4 4.5h4", fill: "none" }, { r: "float", d: 0.15, a: 1.5, o: [19, 8.25] }],
  ],
});
