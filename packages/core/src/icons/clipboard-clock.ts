import { icon } from "../icon.js";

export const ClipboardClock = icon("ClipboardClock", "clipboard-clock", {
  nodes: [
    ["path", { d: "M16 14v2.2l1.6 1" }, { r: "spin", d: 0.1, a: 360, o: [16, 16] }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v.832" }, { r: "press", a: 0.04, o: [12, 13] }],
    ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2" }, { r: "press", a: 0.04, o: [12, 13] }],
    ["circle", { cx: "16", cy: "16", r: "6" }, { r: "pulse", d: 0.1, a: 0.05, o: [16, 16] }],
    ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1" }, { r: "lift", o: [12, 4] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 3L15 3L15 5L9 5Z" }, { r: "lift", o: [12, 4] }],
    [
      "path",
      {
        d: "M16 11L16.13 11.13L17.88 11.38L18.88 12.13L19.25 12.25L19.75 12.75L19.88 13.13L20.63 14.13L20.75 15.25L21 16L20.88 16.13L20.63 17.88L19.88 18.88L19.75 19.25L19.25 19.75L18.88 19.88L17.88 20.63L16.75 20.75L16 21L15.88 20.88L14.13 20.63L13.13 19.88L12.75 19.75L12.25 19.25L12.13 18.88L11.38 17.88L11.25 16.75L11 16L11.13 15.88L11.38 14.13L12.13 13.13L12.25 12.75L12.75 12.25L13.13 12.13L14.13 11.38L15.25 11.25Z",
      },
      { r: "pulse", d: 0.1, a: 0.05, o: [16, 16] },
    ],
    ["path", { d: "M16 14v2.2l1.6 1" }, { r: "spin", d: 0.1, a: 360, o: [16, 16] }, "cut"],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v.832" }, { r: "press", a: 0.04, o: [12, 13] }, "line"],
    ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2" }, { r: "press", a: 0.04, o: [12, 13] }, "line"],
    ["circle", { cx: "16", cy: "16", r: "6", fill: "none" }, { r: "pulse", d: 0.1, a: 0.05, o: [16, 16] }],
    ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1", fill: "none" }, { r: "lift", o: [12, 4] }],
  ],
});
