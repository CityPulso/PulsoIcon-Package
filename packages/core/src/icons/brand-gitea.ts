import { icon } from "../icon.js";

// Drawn after Simple Icons "gitea" (CC0-1.0). Gitea is a trademark of its owner.
export const BrandGitea = icon("BrandGitea", "brand-gitea", {
  nodes: [
    ["path", { d: "M7 6h14v6a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6z" }, { r: "press", a: 0.04, o: [14, 18] }],
    ["path", { d: "M7 8H5a2.5 2.5 0 0 0 0 5h2.4" }, { r: "press", a: 0.04, o: [14, 18] }],
    ["path", { d: "M14 6v3.5M12 11.5l2-2 2 2v2.5h-4z" }, { r: "swing", d: 0.1, a: 14, o: [14, 6] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8 7L13 7L13 9.13L11 11.25L11 14.25L11.75 15L16.25 15L17 14.25L17 11.25L15 9.13L15 7L20 7L20 12.38L19.88 12.5L19.88 13.13L19.63 13.88L19 15L17.63 16.25L16.88 16.63L16.13 16.88L15.5 16.88L15.38 17L12.63 17L12.5 16.88L11.88 16.88L11.13 16.63L10 16L9 15L8.25 13.5L8.38 12.75L8 12.25Z",
      },
      { r: "press", a: 0.04, o: [14, 18] },
    ],
    ["path", { d: "M14 10.88L15 11.88L15 13L13 13L13 11.88Z" }, { r: "swing", d: 0.1, a: 14, o: [14, 6] }],
    ["path", { d: "M7 6h14v6a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6z", fill: "none" }, { r: "press", a: 0.04, o: [14, 18] }],
    ["path", { d: "M7 8H5a2.5 2.5 0 0 0 0 5h2.4" }, { r: "press", a: 0.04, o: [14, 18] }, "line"],
    ["path", { d: "M14 6v3.5M12 11.5l2-2 2 2v2.5h-4z" }, { r: "swing", d: 0.1, a: 14, o: [14, 6] }, "cut"],
  ],
});
