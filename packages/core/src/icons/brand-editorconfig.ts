import { icon } from "../icon.js";

// Drawn after Simple Icons "editorconfig" (CC0-1.0). EditorConfig is a trademark of its owner.
export const BrandEditorconfig = icon("BrandEditorconfig", "brand-editorconfig", {
  nodes: [
    ["circle", { cx: "6", cy: "6.5", r: "3" }],
    ["circle", { cx: "18", cy: "6.5", r: "3" }],
    ["path", { d: "M7.5 9.5C7 15 9 19.5 12 21c3-1.5 5-6 4.5-11.5" }, { r: "wobble", a: 6, o: [12, 14] }],
    ["path", { d: "M9.5 11.5a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0-3.5M14.5 11.5a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0-3.5M11.25 13h1.5" }, { r: "wobble", a: 6, o: [12, 14] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 4.5L7.13 4.88L7.63 5.38L8 6.5L7.63 7.63L7.13 8.13L6 8.5L4.88 8.13L4.38 7.63L4 6.5L4.38 5.38L4.88 4.88Z" }],
    ["path", { d: "M18 4.5L19.13 4.88L19.63 5.38L20 6.5L19.63 7.63L19.13 8.13L18 8.5L16.88 8.13L16.38 7.63L16 6.5L16.38 5.38L16.88 4.88Z" }],
    [
      "path",
      {
        d: "M12 14.25L12.38 15L13.13 15.63L14 16L14.75 16L14.63 16.13L14.63 16.5L14.38 16.75L14.25 17.25L13.63 18.25L12.5 19.5L12 19.75L11.5 19.5L10.38 18.25L9.75 17.25L9.75 17L9.25 16L10 16L10.88 15.63L11.63 15Z",
      },
      { r: "wobble", a: 6, o: [12, 14] },
    ],
    ["circle", { cx: "6", cy: "6.5", r: "3", fill: "none" }],
    ["circle", { cx: "18", cy: "6.5", r: "3", fill: "none" }],
    ["path", { d: "M7.5 9.5C7 15 9 19.5 12 21c3-1.5 5-6 4.5-11.5", fill: "none" }, { r: "wobble", a: 6, o: [12, 14] }],
    [
      "path",
      { d: "M9.5 11.5a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0-3.5M14.5 11.5a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0-3.5M11.25 13h1.5", fill: "none" },
      { r: "wobble", a: 6, o: [12, 14] },
    ],
  ],
});
