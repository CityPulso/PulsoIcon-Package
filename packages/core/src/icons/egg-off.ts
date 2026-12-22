import { icon } from "../icon.js";

export const EggOff = icon("EggOff", "egg-off", {
  nodes: [
    ["path", { d: "m2 2 20 20" }, { r: "wobble", o: [12, 20] }],
    ["path", { d: "M20 14.347V14c0-6-4-12-8-12-1.078 0-2.157.436-3.157 1.19" }, { r: "draw", d: 0.15, o: [14.422, 8.173] }],
    ["path", { d: "M6.206 6.21C4.871 8.4 4 11.2 4 14a8 8 0 0 0 14.568 4.568" }, { r: "wobble", o: [12, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.5 7.88L17.13 18.5L16.13 19.63L14.25 20.63L13 20.75L12.25 21L11.13 20.88L11 20.75L9.75 20.63L8.75 20L8.25 19.88L6.38 18.13L5.38 16.13L5.25 14.88L5 14.13L5 13.13L5.13 13L5.13 12L5.25 11.88L5.38 10.75L5.63 10.25L5.63 9.88L5.88 9.5L5.88 9.13Z",
      },
      { r: "wobble", o: [12, 20] },
    ],
    ["path", { d: "m2 2 20 20", fill: "none" }, { r: "wobble", o: [12, 20] }],
    ["path", { d: "M20 14.347V14c0-6-4-12-8-12-1.078 0-2.157.436-3.157 1.19", fill: "none" }, { r: "draw", d: 0.15, o: [14.422, 8.173] }],
    ["path", { d: "M6.206 6.21C4.871 8.4 4 11.2 4 14a8 8 0 0 0 14.568 4.568", fill: "none" }, { r: "wobble", o: [12, 20] }],
  ],
});
