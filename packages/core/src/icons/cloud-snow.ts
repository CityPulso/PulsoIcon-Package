import { icon } from "../icon.js";

export const CloudSnow = icon("CloudSnow", "cloud-snow", {
  nodes: [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }, { r: "float", a: 1, o: [12.002, 9.622] }],
    ["path", { d: "M8 15h.01" }, { r: "drop", a: -3, o: [12.005, 15] }],
    ["path", { d: "M8 19h.01" }, { r: "drop", d: 0.2, a: -3, o: [12.005, 19] }],
    ["path", { d: "M12 17h.01" }, { r: "drop", d: 0.12, a: -3, o: [12.005, 17] }],
    ["path", { d: "M12 21h.01" }, { r: "drop", d: 0.3, a: -3, o: [12.005, 21] }],
    ["path", { d: "M16 15h.01" }, { r: "drop", d: 0.08, a: -3, o: [12.005, 15] }],
    ["path", { d: "M16 19h.01" }, { r: "drop", d: 0.28, a: -3, o: [12.005, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8.25 4.13L9.25 4.13L9.38 4.25L10.13 4.25L10.25 4.38L11 4.38L11.25 4.5L13.13 5.75L13.63 6.25L14.5 8L15.25 8.88L15.5 9L17.63 9L17.75 9.13L18.75 9.25L19.5 9.63L20.38 10.5L20.88 11.63L20.88 12.38L21 12.5L20.88 13.25L20.5 14.25L19.13 15.88L19.13 13.88L18.75 12.88L18.13 12.25L17 11.88L7 11.88L6.88 12L6.38 12L5.88 12.25L5.25 12.88L5 13.38L4.88 14.5L3.38 12L3.13 9.13L3.5 8.38L4 6.75L5.88 4.88L7 4.63Z",
      },
      { r: "float", a: 1, o: [12.002, 9.622] },
    ],
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", fill: "none" }, { r: "float", a: 1, o: [12.002, 9.622] }],
    ["path", { d: "M8 15h.01", fill: "none" }, { r: "drop", a: -3, o: [12.005, 15] }],
    ["path", { d: "M8 19h.01", fill: "none" }, { r: "drop", d: 0.2, a: -3, o: [12.005, 19] }],
    ["path", { d: "M12 17h.01", fill: "none" }, { r: "drop", d: 0.12, a: -3, o: [12.005, 17] }],
    ["path", { d: "M12 21h.01", fill: "none" }, { r: "drop", d: 0.3, a: -3, o: [12.005, 21] }],
    ["path", { d: "M16 15h.01", fill: "none" }, { r: "drop", d: 0.08, a: -3, o: [12.005, 15] }],
    ["path", { d: "M16 19h.01", fill: "none" }, { r: "drop", d: 0.28, a: -3, o: [12.005, 19] }],
  ],
});
