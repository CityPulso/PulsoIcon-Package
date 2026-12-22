import { icon } from "../icon.js";

export const GamepadButtonX = icon("GamepadButtonX", "gamepad-button-x", {
  nodes: [
    ["circle", { cx: "20.5", cy: "12", r: "1.5" }, { r: "pop", d: 0.15, o: [20.5, 12] }],
    ["circle", { cx: "15", cy: "4", r: "1.5" }, { r: "pop", d: 0.21, o: [15, 4] }],
    ["circle", { cx: "15", cy: "20", r: "1.5" }, { r: "pop", d: 0.27, o: [15, 20] }],
    ["circle", { cx: "8.5", cy: "12", r: "6" }, { r: "press", a: 0.12, o: [8.5, 12] }],
    ["path", { d: "m6.5 9.5 4 5" }, { r: "press", a: 0.12, o: [8.5, 12] }],
    ["path", { d: "m10.5 9.5-4 5" }, { r: "press", a: 0.12, o: [8.5, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8.5 7L8.63 7.13L10.38 7.38L11.38 8.13L11.75 8.25L12.25 8.75L12.38 9.13L13.13 10.13L13.25 11.25L13.5 12L13.38 12.13L13.13 13.88L12.38 14.88L12.25 15.25L11.75 15.75L11.38 15.88L10.38 16.63L9.25 16.75L8.5 17L8.38 16.88L6.63 16.63L5.63 15.88L5.25 15.75L4.75 15.25L4.63 14.88L3.88 13.88L3.75 12.75L3.5 12L3.63 11.88L3.88 10.13L4.63 9.13L4.75 8.75L5.25 8.25L5.63 8.13L6.63 7.38L7.75 7.25Z",
      },
      { r: "press", a: 0.12, o: [8.5, 12] },
    ],
    ["circle", { cx: "20.5", cy: "12", r: "1.5", fill: "none" }, { r: "pop", d: 0.15, o: [20.5, 12] }],
    ["circle", { cx: "15", cy: "4", r: "1.5", fill: "none" }, { r: "pop", d: 0.21, o: [15, 4] }],
    ["circle", { cx: "15", cy: "20", r: "1.5", fill: "none" }, { r: "pop", d: 0.27, o: [15, 20] }],
    ["circle", { cx: "8.5", cy: "12", r: "6", fill: "none" }, { r: "press", a: 0.12, o: [8.5, 12] }],
    ["path", { d: "m6.5 9.5 4 5" }, { r: "press", a: 0.12, o: [8.5, 12] }, "cut"],
    ["path", { d: "m10.5 9.5-4 5" }, { r: "press", a: 0.12, o: [8.5, 12] }, "cut"],
  ],
});
