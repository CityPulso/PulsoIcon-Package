import { icon } from "../icon.js";

// Drawn after Simple Icons "kando" (CC-BY-4.0). Kando is a trademark of its owner.
export const BrandKando = icon("BrandKando", "brand-kando", {
  nodes: [
    ["circle", { cx: "7", cy: "7.5", r: "3" }, { r: "pop", o: [7, 7.5] }],
    ["ellipse", { cx: "17", cy: "6", rx: "2.5", ry: "3.5" }, { r: "pop", o: [17, 6], d: 0.08 }],
    ["ellipse", { cx: "6", cy: "16", rx: "2.5", ry: "3" }, { r: "pop", o: [6, 16], d: 0.16 }],
    ["circle", { cx: "12.5", cy: "19", r: "2.5" }, { r: "pop", o: [12.5, 19], d: 0.24 }],
    ["circle", { cx: "18", cy: "15", r: "2.5" }, { r: "pop", o: [18, 15], d: 0.32 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M16.63 3.63L17.38 3.63L18 4.25L18.38 5L18.38 5.75L18.5 5.88L18.38 7L18 7.75L17.38 8.38L16.63 8.38L16 7.75L15.63 7L15.63 6.25L15.5 6.13L15.63 5L16 4.25Z" },
      { r: "pop", o: [17, 6], d: 0.08 },
    ],
    ["path", { d: "M7 5.5L8.13 5.88L8.63 6.38L9 7.5L8.63 8.63L8.13 9.13L7 9.5L5.88 9.13L5.38 8.63L5 7.5L5.38 6.38L5.88 5.88Z" }, { r: "pop", o: [7, 7.5] }],
    ["path", { d: "M18 13.5L19 13.88L19.5 15L19.13 16L18 16.5L17 16.13L16.5 15L16.88 14Z" }, { r: "pop", o: [18, 15], d: 0.32 }],
    [
      "path",
      {
        d: "M6 14L6.13 14.13L6.5 14.13L7 14.5L7.25 14.88L7.38 15.75L7.5 15.88L7.38 16.75L7 17.5L6.5 17.88L6.13 17.88L6 18L5.88 17.88L5.5 17.88L5 17.5L4.75 17.13L4.63 16.25L4.5 16.13L4.63 15.25L5 14.5L5.5 14.13L5.88 14.13Z",
      },
      { r: "pop", o: [6, 16], d: 0.16 },
    ],
    ["path", { d: "M12.5 17.5L13.5 17.88L14 19L13.63 20L12.5 20.5L11.5 20.13L11 19L11.38 18Z" }, { r: "pop", o: [12.5, 19], d: 0.24 }],
    ["circle", { cx: "7", cy: "7.5", r: "3", fill: "none" }, { r: "pop", o: [7, 7.5] }],
    ["ellipse", { cx: "17", cy: "6", rx: "2.5", ry: "3.5", fill: "none" }, { r: "pop", o: [17, 6], d: 0.08 }],
    ["ellipse", { cx: "6", cy: "16", rx: "2.5", ry: "3", fill: "none" }, { r: "pop", o: [6, 16], d: 0.16 }],
    ["circle", { cx: "12.5", cy: "19", r: "2.5", fill: "none" }, { r: "pop", o: [12.5, 19], d: 0.24 }],
    ["circle", { cx: "18", cy: "15", r: "2.5", fill: "none" }, { r: "pop", o: [18, 15], d: 0.32 }],
  ],
});
