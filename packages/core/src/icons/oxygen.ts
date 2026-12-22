import { icon } from "../icon.js";

export const Oxygen = icon("Oxygen", "oxygen", {
  text: true,
  nodes: [
    ["circle", { cx: "9", cy: "12", r: "6" }, { r: "pulse", a: 0.08, o: [9, 12] }],
    ["path", { d: "M16 15a2 2 0 1 1 3.5 1.3L16 20h4" }, { r: "float", d: 0.15, a: 1.5, o: [18, 17] }],
  ],
});
