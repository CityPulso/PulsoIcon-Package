import { icon } from "../icon.js";

export const FolderSymlink = icon("FolderSymlink", "folder-symlink", {
  nodes: [
    [
      "path",
      { d: "M2 9.35V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" },
      { r: "press", a: 0.04, o: [12, 20] },
    ],
    ["path", { d: "m8 16 3-3-3-3" }, { r: "draw", d: 0.1, o: [9.5, 13] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M3.88 4L8.13 4L8.75 4.38L9.5 5.63L10.5 6.63L11.25 6.88L7 6.88L6.88 7L6.38 7L5.88 7.25L5.25 7.88L5 8.38L4.88 9.25L3 9.25L3 4.88L3.13 4.5L3.5 4.13Z" },
      { r: "press", a: 0.04, o: [12, 20] },
    ],
    [
      "path",
      {
        d: "M12.13 7L20.13 7L20.5 7.13L20.88 7.5L21 7.88L21 18.13L20.88 18.5L20.5 18.88L20.13 19L12.13 19L12.63 19L13.13 18.75L13.75 18.13L14.13 17L14.13 9L13.75 7.88L13.13 7.25L12.63 7Z",
      },
      { r: "press", a: 0.04, o: [12, 20] },
    ],
    [
      "path",
      { d: "M3.88 14L4.88 14L4.88 17L5.25 18.13L5.88 18.75L6.38 19L6.88 19L3.88 19L3.5 18.88L3.13 18.5L3 18.13L3 14.88L3.13 14.5L3.5 14.13Z" },
      { r: "press", a: 0.04, o: [12, 20] },
    ],
    [
      "path",
      { d: "M2 9.35V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7", fill: "none" },
      { r: "press", a: 0.04, o: [12, 20] },
    ],
    ["path", { d: "m8 16 3-3-3-3", fill: "none" }, { r: "draw", d: 0.1, o: [9.5, 13] }],
  ],
});
