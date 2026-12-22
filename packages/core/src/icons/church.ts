import { icon } from "../icon.js";

export const Church = icon("Church", "church", {
  nodes: [
    ["path", { d: "M10 9h4" }, { r: "spin", a: 90, o: [12, 9] }],
    ["path", { d: "M12 7v5" }, { r: "spin", a: 90, o: [12, 9] }],
    ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }, { r: "grow", d: 0.2, o: [12, 21] }],
    ["path", { d: "m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14" }, { r: "press", a: 0.04, o: [12, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 3L17 7L17 20L15 20L15 17.5L14.88 17.38L14.88 17L14.38 16.13L13.88 15.63L13 15.13L12.63 15.13L12.5 15L11 15.13L10.13 15.63L9.63 16.13L9.13 17L9.13 17.38L9 17.5L9 20L7 20L7 7Z",
      },
      { r: "press", a: 0.04, o: [12, 21] },
    ],
    ["path", { d: "M5 10.75L5 20L3.88 20L3.5 19.88L3.13 19.5L3 19.13L3 12Z" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M19 10.75L21 12L21 19.13L20.88 19.5L20.5 19.88L20.13 20L19 20Z" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M10 9h4" }, { r: "spin", a: 90, o: [12, 9] }, "cut"],
    ["path", { d: "M12 7v5" }, { r: "spin", a: 90, o: [12, 9] }, "cut"],
    ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", fill: "none" }, { r: "grow", d: 0.2, o: [12, 21] }],
    ["path", { d: "m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M6 20.5L6 9.5" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M18 9.5L18 20.5" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
  ],
});
