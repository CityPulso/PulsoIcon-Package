import { icon } from "../icon.js";

export const TagPlus = icon("TagPlus", "tag-plus", {
  nodes: [
    ["path", { d: "M16 13h6" }, { r: "spin", d: 0.1, a: 90, o: [19, 13] }],
    [
      "path",
      { d: "m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l1.79-1.79" },
      { r: "swing", a: 8, o: [3, 3] },
    ],
    ["path", { d: "M19 10v6" }, { r: "spin", d: 0.1, a: 90, o: [19, 13] }],
    ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" }, { r: "swing", a: 8, o: [3, 3] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M3.88 3L11.38 3L11.88 3.25L15.5 6.88L14.38 7L13.88 7.25L13.25 7.88L12.88 9L12.88 17L13 17.13L13 17.63L13.25 18.13L13.88 18.75L14.38 19L15.5 19.13L14 20.63L13.25 21L12.75 21L12 20.63L3.25 11.88L3 11.38L3 3.88L3.13 3.5L3.5 3.13Z",
      },
      { r: "swing", a: 8, o: [3, 3] },
    ],
    [
      "path",
      { d: "m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l1.79-1.79", fill: "none" },
      { r: "swing", a: 8, o: [3, 3] },
    ],
    ["circle", { cx: "7.5", cy: "7.5", r: ".5" }, { r: "swing", a: 8, o: [3, 3] }, "cut"],
    ["path", { d: "M16 13h6", fill: "none" }, { r: "spin", d: 0.1, a: 90, o: [19, 13] }],
    ["path", { d: "M19 10v6", fill: "none" }, { r: "spin", d: 0.1, a: 90, o: [19, 13] }],
  ],
});
