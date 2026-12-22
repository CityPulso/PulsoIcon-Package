import { icon } from "../icon.js";

export const BrandGithubCopilot = icon("BrandGithubCopilot", "brand-github-copilot", {
  nodes: [
    ["path", { d: "M4 15v-3a8 8 0 0 1 16 0v3" }, { r: "float", a: 1.5, o: [12, 10] }],
    ["path", { d: "M4 15c0 3 3.5 5 8 5s8-2 8-5" }, { r: "press", a: 0.05, o: [12, 17.5] }],
    ["rect", { x: "6.5", y: "9", width: "4.5", height: "3.5", rx: "1.5" }, { r: "float", a: 1.5, o: [12, 10] }],
    ["rect", { x: "13", y: "9", width: "4.5", height: "3.5", rx: "1.5" }, { r: "float", a: 1.5, o: [12, 10] }],
    ["path", { d: "M10 15.5v1.5" }, { r: "blink", d: 0.2, o: [12, 16.25] }],
    ["path", { d: "M14 15.5v1.5" }, { r: "blink", d: 0.2, o: [12, 16.25] }],
    ["path", { d: "M2 13v3" }, { r: "fade", d: 0.1, o: [2, 14.5] }],
    ["path", { d: "M22 13v3" }, { r: "fade", d: 0.1, o: [22, 14.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 5L12.13 5.13L12.63 5.13L14 5.5L14.63 5.5L15.75 6.38L16.88 7L17.5 7.88L17.5 8L12.75 8L12.5 8.13L12 8.75L12 12.75L12.13 13L12.75 13.5L17.75 13.5L18 13.38L18.5 12.75L18.5 9.38L18.5 10L18.63 10.13L18.63 10.63L19 12L19 15.13L18.88 15.25L18.75 16.13L18.13 17L17.75 17.38L16.25 18.25L15.13 18.63L14.63 18.63L13.88 18.88L12.88 18.88L12.75 19L10.13 18.88L7.75 18.25L7 17.88L5.88 17L5.25 16.13L5.13 15.25L5 15.13L5 12L5.13 11.88L5.13 11.38L5.5 10L5.5 9.38L5.5 12.75L6 13.38L6.25 13.5L11.25 13.5L11.88 13L12 12.75L12 8.75L11.5 8.13L11.25 8L6.5 8L6.5 7.88L7.13 7L8.25 6.38L9.38 5.5L10 5.5L10.13 5.38L10.63 5.38Z",
      },
      { r: "float", a: 1.5, o: [12, 10] },
    ],
    ["path", { d: "M7.5 10L10 10L10 11.5L7.5 11.5Z" }, { r: "float", a: 1.5, o: [12, 10] }],
    ["path", { d: "M14 10L16.5 10L16.5 11.5L14 11.5Z" }, { r: "float", a: 1.5, o: [12, 10] }],
    ["path", { d: "M4 15v-3a8 8 0 0 1 16 0v3", fill: "none" }, { r: "float", a: 1.5, o: [12, 10] }],
    ["path", { d: "M4 15L4 13.25" }, { r: "float", a: 1.5, o: [12, 10] }, "cut"],
    ["path", { d: "M20 13.25L20 15" }, { r: "float", a: 1.5, o: [12, 10] }, "cut"],
    ["path", { d: "M4 15c0 3 3.5 5 8 5s8-2 8-5", fill: "none" }, { r: "press", a: 0.05, o: [12, 17.5] }],
    ["path", { d: "M4 15L4.06 15.43" }, { r: "press", a: 0.05, o: [12, 17.5] }, "cut"],
    ["path", { d: "M19.94 15.43L20 15" }, { r: "press", a: 0.05, o: [12, 17.5] }, "cut"],
    ["rect", { x: "6.5", y: "9", width: "4.5", height: "3.5", rx: "1.5" }, { r: "float", a: 1.5, o: [12, 10] }, "cut"],
    ["rect", { x: "13", y: "9", width: "4.5", height: "3.5", rx: "1.5" }, { r: "float", a: 1.5, o: [12, 10] }, "cut"],
    ["path", { d: "M10 15.5v1.5" }, { r: "blink", d: 0.2, o: [12, 16.25] }, "cut"],
    ["path", { d: "M14 15.5v1.5" }, { r: "blink", d: 0.2, o: [12, 16.25] }, "cut"],
    ["path", { d: "M2 13v3", fill: "none" }, { r: "fade", d: 0.1, o: [2, 14.5] }],
    ["path", { d: "M22 13v3", fill: "none" }, { r: "fade", d: 0.1, o: [22, 14.5] }],
  ],
});
