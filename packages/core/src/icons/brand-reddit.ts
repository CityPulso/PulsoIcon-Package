import { icon } from "../icon.js";

export const BrandReddit = icon("BrandReddit", "brand-reddit", {
  nodes: [
    ["ellipse", { cx: "12", cy: "14.5", rx: "8", ry: "5.5" }, { r: "wobble", a: 4, o: [12, 15] }],
    ["circle", { cx: "4.5", cy: "10.5", r: "1.5" }, { r: "wobble", a: 4, o: [12, 15] }],
    ["circle", { cx: "19.5", cy: "10.5", r: "1.5" }, { r: "wobble", a: 4, o: [12, 15] }],
    ["path", { d: "M12 9l1.2-5 3.8 1" }, { r: "swing", d: 0.05, a: 15, o: [12, 9] }],
    ["circle", { cx: "18.5", cy: "5", r: "1.5" }, { r: "swing", d: 0.05, a: 15, o: [12, 9] }],
    ["path", { d: "M9 13.5h.01M15 13.5h.01" }, { r: "blink", d: 0.15, o: [12, 13.5] }],
    ["path", { d: "M9.5 17c1.5.8 3.5.8 5 0" }, { r: "draw", d: 0.2, o: [12, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.88 10L14.75 10.38L15.13 10.63L15.38 10.63L16.5 11.25L17 11.38L18.5 12.88L18.5 13.25L18.88 14.13L18.88 14.88L18.5 15.75L18.5 16.13L17 17.63L14.75 18.63L12.25 18.88L12.13 19L10.88 18.88L10.75 18.75L9.25 18.63L7 17.63L5.5 16.13L5.5 15.75L5.13 14.88L5.13 14.13L5.5 13.25L5.5 12.88L7 11.38L9.25 10.38L11.75 10.13Z",
      },
      { r: "wobble", a: 4, o: [12, 15] },
    ],
    ["ellipse", { cx: "12", cy: "14.5", rx: "8", ry: "5.5", fill: "none" }, { r: "wobble", a: 4, o: [12, 15] }],
    ["circle", { cx: "4.5", cy: "10.5", r: "1.5", fill: "none" }, { r: "wobble", a: 4, o: [12, 15] }],
    ["circle", { cx: "19.5", cy: "10.5", r: "1.5", fill: "none" }, { r: "wobble", a: 4, o: [12, 15] }],
    ["path", { d: "M12 9l1.2-5 3.8 1", fill: "none" }, { r: "swing", d: 0.05, a: 15, o: [12, 9] }],
    ["circle", { cx: "18.5", cy: "5", r: "1.5", fill: "none" }, { r: "swing", d: 0.05, a: 15, o: [12, 9] }],
    ["path", { d: "M9 13.5h.01M15 13.5h.01" }, { r: "blink", d: 0.15, o: [12, 13.5] }, "cut"],
    ["path", { d: "M9.5 17c1.5.8 3.5.8 5 0" }, { r: "draw", d: 0.2, o: [12, 17] }, "cut"],
  ],
});
