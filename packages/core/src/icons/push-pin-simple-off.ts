import { icon } from "../icon.js";

// Drawn after Phosphor Icons "push-pin-simple-slash" (MIT, Copyright (c) 2023 Phosphor Icons).

export const PushPinSimpleOff = icon("PushPinSimpleOff", "push-pin-simple-off", {
  nodes: [
    ["path", { d: "M8 3h8M15 3l1.5 12M16.5 15H20M4 15h9.5M9 3l-.55 4.4M8.16 9.7 7.5 15" }, { r: "bounce", y: -1, a: 2, o: [12, 12] }],
    ["path", { d: "M12 15v7" }, { r: "bounce", y: -1, a: 2, o: [12, 12] }],
    ["path", { d: "m2 2 20 20" }, { r: "draw", d: 0.1, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9.88 4L14.13 4L14.13 4.75L14.25 4.88L14.25 5.75L14.38 5.88L14.38 6.75L14.5 6.88L14.5 7.75L14.63 7.88L14.63 8.75L14.75 8.88L14.75 9.63L14.88 9.75L14.88 10.63L15 10.75L15 11.63L15.13 11.75L15.13 12.63L15.25 12.75L15.38 14L9.38 8L9.63 5.88L9.75 5.75Z",
      },
      { r: "bounce", y: -1, a: 2, o: [12, 12] },
    ],
    ["path", { d: "M9.13 10.5L12.63 14L8.63 14Z" }, { r: "bounce", y: -1, a: 2, o: [12, 12] }],
    ["path", { d: "M8 3h8M15 3l1.5 12M16.5 15H20M4 15h9.5M9 3l-.55 4.4M8.16 9.7 7.5 15", fill: "none" }, { r: "bounce", y: -1, a: 2, o: [12, 12] }],
    ["path", { d: "M8.51 6.91L8.45 7.4" }, { r: "bounce", y: -1, a: 2, o: [12, 12] }, "cut"],
    ["path", { d: "M12 15v7" }, { r: "bounce", y: -1, a: 2, o: [12, 12] }, "line"],
    ["path", { d: "m2 2 20 20", fill: "none" }, { r: "draw", d: 0.1, o: [12, 12] }],
    ["path", { d: "M9.02 9.02L14.11 14.11" }, { r: "draw", d: 0.1, o: [12, 12] }, "cut"],
  ],
});
