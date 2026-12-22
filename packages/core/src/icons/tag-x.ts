import { icon } from "../icon.js";

export const TagX = icon("TagX", "tag-x", {
  nodes: [
    [
      "path",
      { d: "m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.43 2.43 0 0 0 3.42 0l1.79-1.79" },
      { r: "swing", a: 8, o: [3, 3] },
    ],
    ["path", { d: "m16.5 10.5 5 5" }, { r: "draw", d: 0.1, o: [19, 13] }],
    ["path", { d: "m21.5 10.5-5 5" }, { r: "draw", d: 0.2, o: [19, 13] }],
    ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" }, { r: "swing", a: 8, o: [3, 3] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M3.88 3L11.38 3L11.88 3.25L16.13 7.38L14.88 7.5L14.38 7.75L13.75 8.38L13.38 9.5L13.38 16.5L13.5 16.63L13.5 17.13L13.75 17.63L14.38 18.25L14.88 18.5L16.13 18.63L14 20.63L13.25 21L12.75 21L12 20.63L3.25 11.88L3 11.38L3 3.88L3.13 3.5L3.5 3.13Z",
      },
      { r: "swing", a: 8, o: [3, 3] },
    ],
    [
      "path",
      { d: "m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.43 2.43 0 0 0 3.42 0l1.79-1.79", fill: "none" },
      { r: "swing", a: 8, o: [3, 3] },
    ],
    ["circle", { cx: "7.5", cy: "7.5", r: ".5" }, { r: "swing", a: 8, o: [3, 3] }, "cut"],
    ["path", { d: "m16.5 10.5 5 5", fill: "none" }, { r: "draw", d: 0.1, o: [19, 13] }],
    ["path", { d: "m21.5 10.5-5 5", fill: "none" }, { r: "draw", d: 0.2, o: [19, 13] }],
  ],
});
