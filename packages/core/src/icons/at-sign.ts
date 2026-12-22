import { icon } from "../icon.js";

export const AtSign = icon("AtSign", "at-sign", {
  text: true,
  nodes: [
    ["circle", { cx: "12", cy: "12", r: "4" }, { r: "pop", d: 0.1, o: [12, 12] }],
    ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" }, { r: "spin", a: -360, o: [12, 12] }],
  ],
  // A glyph: it stays strokes.
  solid: [
    ["circle", { cx: "12", cy: "12", r: "4", fill: "none" }, { r: "pop", d: 0.1, o: [12, 12] }],
    ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", fill: "none" }, { r: "spin", a: -360, o: [12, 12] }],
  ],
});
