import { icon } from "../icon.js";

// Drawn after Simple Icons "googleassistant" (CC0-1.0). Google Assistant is a trademark of its owner.
export const BrandGoogleAssistant = icon("BrandGoogleAssistant", "brand-google-assistant", {
  nodes: [
    ["circle", { cx: "7", cy: "7.5", r: "4.5" }, { r: "pulse", a: 0.12, o: [7, 7.5] }],
    ["circle", { cx: "17", cy: "11.5", r: "2" }, { r: "pulse", d: 0.1, a: 0.2, o: [17, 11.5] }],
    ["circle", { cx: "15.5", cy: "18.5", r: "2.8" }, { r: "pulse", d: 0.2, a: 0.15, o: [15.5, 18.5] }],
    ["path", { d: "M20.5 6.5h.01" }, { r: "pop", d: 0.3, o: [20.5, 6.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7 4L7.13 4.13L8.25 4.25L9.13 4.75L9.75 5.38L10.13 6L10.38 7.38L10.5 7.5L10.38 7.63L10.25 8.75L9.75 9.63L9.13 10.25L8.5 10.63L7.13 10.88L7 11L6.88 10.88L5.75 10.75L4.88 10.25L4.25 9.63L3.88 9L3.63 7.63L3.5 7.5L3.63 7.38L3.75 6.25L4.25 5.38L4.88 4.75L5.5 4.38L6.88 4.13Z",
      },
      { r: "pulse", a: 0.12, o: [7, 7.5] },
    ],
    [
      "path",
      {
        d: "M15.25 16.75L16.25 16.88L17.13 17.75L17.13 18.13L17.25 18.25L17.13 19.25L16.25 20.13L15.88 20.13L15.75 20.25L14.75 20.13L13.88 19.25L13.88 18.88L13.75 18.75L13.88 17.75L14.75 16.88L15.13 16.88Z",
      },
      { r: "pulse", d: 0.2, a: 0.15, o: [15.5, 18.5] },
    ],
    ["circle", { cx: "7", cy: "7.5", r: "4.5", fill: "none" }, { r: "pulse", a: 0.12, o: [7, 7.5] }],
    ["circle", { cx: "17", cy: "11.5", r: "2", fill: "none" }, { r: "pulse", d: 0.1, a: 0.2, o: [17, 11.5] }],
    ["circle", { cx: "15.5", cy: "18.5", r: "2.8", fill: "none" }, { r: "pulse", d: 0.2, a: 0.15, o: [15.5, 18.5] }],
    ["path", { d: "M20.5 6.5h.01", fill: "none" }, { r: "pop", d: 0.3, o: [20.5, 6.5] }],
  ],
});
