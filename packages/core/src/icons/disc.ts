import { icon } from "../icon.js";

export const Disc = icon("Disc", "disc", {
  svg: { r: "spin", a: 360 },
  nodes: [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["circle", { cx: "12", cy: "12", r: "2" }],
  ],
});
