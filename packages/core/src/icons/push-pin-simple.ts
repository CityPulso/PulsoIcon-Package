import { icon } from "../icon.js";

// Drawn after Phosphor Icons "push-pin-simple" (MIT, Copyright (c) 2023 Phosphor Icons).

export const PushPinSimple = icon("PushPinSimple", "push-pin-simple", {
  nodes: [
    ["path", { d: "M8 3h8M9 3 7.5 15M15 3l1.5 12M4 15h16" }, { r: "drop", a: 3, o: [12, 9] }],
    ["path", { d: "M12 15v7" }, { r: "grow", d: 0.15, o: [12, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9.88 4L14.13 4L14.13 4.75L14.25 4.88L14.25 5.75L14.38 5.88L14.38 6.75L14.5 6.88L14.5 7.75L14.63 7.88L14.63 8.75L14.75 8.88L14.75 9.63L14.88 9.75L14.88 10.63L15 10.75L15 11.63L15.13 11.75L15.13 12.63L15.25 12.75L15.38 14L8.63 14L8.75 12.75L8.88 12.63L8.88 11.75L9 11.63L9 10.75L9.13 10.63L9.13 9.75L9.25 9.63L9.25 8.88L9.38 8.75L9.38 7.88L9.5 7.75Z",
      },
      { r: "drop", a: 3, o: [12, 9] },
    ],
    ["path", { d: "M8 3h8M9 3 7.5 15M15 3l1.5 12M4 15h16", fill: "none" }, { r: "drop", a: 3, o: [12, 9] }],
    ["path", { d: "M12 15v7" }, { r: "grow", d: 0.15, o: [12, 15] }, "line"],
  ],
});
