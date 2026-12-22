import { icon } from "../icon.js";

export const FolderUser = icon("FolderUser", "folder-user", {
  nodes: [
    ["path", { d: "M10.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2V9.255" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M22 22a4 4 0 0 0-8 0" }, { r: "rise", d: 0.15, a: 1, o: [18, 20] }],
    ["circle", { cx: "18", cy: "15", r: "3" }, { r: "float", d: 0.1, a: 1.5, o: [18, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M3.88 4L8.13 4L8.75 4.38L9.5 5.63L10.5 6.63L11.38 7L20.13 7L20.5 7.13L20.88 7.5L21 7.88L21 8.88L13 8.88L11.88 9.25L11.25 9.88L10.88 11L10.88 19.25L10.5 19L3.88 19L3.5 18.88L3.13 18.5L3 18.13L3 4.88L3.13 4.5L3.5 4.13Z",
      },
      { r: "press", a: 0.04, o: [12, 20] },
    ],
    [
      "path",
      { d: "M10.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2V9.255", fill: "none" },
      { r: "press", a: 0.04, o: [12, 20] },
    ],
    ["path", { d: "M22 22a4 4 0 0 0-8 0" }, { r: "rise", d: 0.15, a: 1, o: [18, 20] }],
    ["circle", { cx: "18", cy: "15", r: "3" }, { r: "float", d: 0.1, a: 1.5, o: [18, 15] }],
    ["circle", { cx: "18", cy: "15", r: "5" }, { r: "float", d: 0.1, a: 1.5, o: [18, 15] }, "cut"],
  ],
});
