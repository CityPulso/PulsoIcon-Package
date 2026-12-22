import { icon } from "../icon.js";

export const PoliceCar = icon("PoliceCar", "police-car", {
  nodes: [
    [
      "path",
      {
        d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
      },
      { r: "bounce", y: -1, a: 1, o: [12, 12] },
    ],
    ["path", { d: "M9 17h6" }, { r: "bounce", y: -1, a: 1, o: [12, 12] }],
    ["circle", { cx: "7", cy: "17", r: "2" }, { r: "spin", a: 360, o: [7, 17] }],
    ["circle", { cx: "17", cy: "17", r: "2" }, { r: "spin", a: 360, o: [17, 17] }],
    ["path", { d: "M7 7V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2" }, { r: "flicker", o: [9, 5.5] }],
    ["path", { d: "M5 3.5 4 2.5M13 3.5l1-1" }, { r: "flicker", d: 0.15, o: [9, 3] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5 8L12.25 8L12.63 8.13L13.38 8.63L15.5 10.88L17.63 11.5L18.13 11.5L18.63 11.75L19.13 11.75L20.63 12.25L21 12.88L21 16L19.88 16L19.38 15.13L18.88 14.63L18 14.13L17.63 14.13L17.5 14L16.5 14L15.5 14.38L14.63 15.13L14.13 16L9.88 16L9.38 15.13L8.88 14.63L8 14.13L7.63 14.13L7.5 14L6 14.13L5.13 14.63L4.63 15.13L4.13 16L3 16L3 11.75L3.13 11.63L3.13 11.13L4.5 8.38Z",
      },
      { r: "bounce", y: -1, a: 1, o: [12, 12] },
    ],
    [
      "path",
      {
        d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
        fill: "none",
      },
      { r: "bounce", y: -1, a: 1, o: [12, 12] },
    ],
    ["path", { d: "M9 17h6", fill: "none" }, { r: "bounce", y: -1, a: 1, o: [12, 12] }],
    ["circle", { cx: "7", cy: "17", r: "2", fill: "none" }, { r: "spin", a: 360, o: [7, 17] }],
    ["circle", { cx: "17", cy: "17", r: "2", fill: "none" }, { r: "spin", a: 360, o: [17, 17] }],
    ["path", { d: "M7 7V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2" }, { r: "flicker", o: [9, 5.5] }, "line"],
    ["path", { d: "M5 3.5 4 2.5M13 3.5l1-1", fill: "none" }, { r: "flicker", d: 0.15, o: [9, 3] }],
  ],
});
