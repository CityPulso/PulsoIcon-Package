import { icon } from "../icon.js";

// Drawn after Simple Icons "julia" (CC0-1.0). Julia is a trademark of its owner.
export const BrandJulia = icon("BrandJulia", "brand-julia", {
  nodes: [
    ["circle", { cx: "12", cy: "7", r: "4" }, { r: "pop", o: [12, 7] }],
    ["circle", { cx: "7", cy: "16", r: "4" }, { r: "pop", o: [7, 16], d: 0.1 }],
    ["circle", { cx: "17", cy: "16", r: "4" }, { r: "pop", o: [17, 16], d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4L12.13 4.13L13.13 4.25L14.13 4.88L14.75 5.88L14.88 6.88L15 7L14.88 7.13L14.75 8.13L14.13 9.13L13.13 9.75L12.13 9.88L12 10L11.88 9.88L10.88 9.75L9.88 9.13L9.25 8.13L9.13 7.13L9 7L9.13 6.88L9.25 5.88L9.88 4.88L10.88 4.25L11.88 4.13Z",
      },
      { r: "pop", o: [12, 7] },
    ],
    [
      "path",
      {
        d: "M7 13L7.13 13.13L8.13 13.25L9.13 13.88L9.75 14.88L9.88 15.88L10 16L9.88 16.13L9.75 17.13L9.13 18.13L8.13 18.75L7.13 18.88L7 19L6.88 18.88L5.88 18.75L4.88 18.13L4.25 17.13L4.13 16.13L4 16L4.13 15.88L4.25 14.88L4.88 13.88L5.88 13.25L6.88 13.13Z",
      },
      { r: "pop", o: [7, 16], d: 0.1 },
    ],
    [
      "path",
      {
        d: "M17 13L17.13 13.13L18.13 13.25L19.13 13.88L19.75 14.88L19.88 15.88L20 16L19.88 16.13L19.75 17.13L19.13 18.13L18.13 18.75L17.13 18.88L17 19L16.88 18.88L15.88 18.75L14.88 18.13L14.25 17.13L14.13 16.13L14 16L14.13 15.88L14.25 14.88L14.88 13.88L15.88 13.25L16.88 13.13Z",
      },
      { r: "pop", o: [17, 16], d: 0.2 },
    ],
    ["circle", { cx: "12", cy: "7", r: "4", fill: "none" }, { r: "pop", o: [12, 7] }],
    ["circle", { cx: "7", cy: "16", r: "4", fill: "none" }, { r: "pop", o: [7, 16], d: 0.1 }],
    ["circle", { cx: "17", cy: "16", r: "4", fill: "none" }, { r: "pop", o: [17, 16], d: 0.2 }],
  ],
});
