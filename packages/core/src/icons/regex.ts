import { icon } from "../icon.js";

export const Regex = icon("Regex", "regex", {
  text: true,
  nodes: [
    ["path", { d: "M17 3v10" }, { r: "spin", a: 90, o: [17, 8] }],
    ["path", { d: "m12.67 5.5 8.66 5" }, { r: "spin", a: 90, o: [17, 8] }],
    ["path", { d: "m12.67 10.5 8.66-5" }, { r: "spin", a: 90, o: [17, 8] }],
    ["path", { d: "M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2z" }, { r: "pop", d: 0.1, o: [6, 18] }],
  ],
  // Filled as a drawing: its closed shapes are bodies, not letters.
  solid: [
    ["path", { d: "M17 3v10", fill: "none" }, { r: "spin", a: 90, o: [17, 8] }],
    ["path", { d: "m12.67 5.5 8.66 5", fill: "none" }, { r: "spin", a: 90, o: [17, 8] }],
    ["path", { d: "m12.67 10.5 8.66-5", fill: "none" }, { r: "spin", a: 90, o: [17, 8] }],
    ["path", { d: "M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2z" }, { r: "pop", d: 0.1, o: [6, 18] }],
  ],
});
