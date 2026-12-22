import { icon } from "../icon.js";

// Drawn after Simple Icons "apachehadoop" (Apache-2.0). Apache Hadoop is a trademark of its owner.
export const BrandApacheHadoop = icon("BrandApacheHadoop", "brand-apache-hadoop", {
  nodes: [
    ["path", { d: "M3 18.5V10a4.5 4.5 0 0 1 4.5-4.5h8.5a4.5 4.5 0 0 1 4.5 4.5V20h-3v-3.5h-5V20h-3v-5.5" }, { r: "wobble", a: 4, o: [12, 20] }],
    ["path", { d: "M8.5 5.5v4a2.5 2.5 0 0 0 2.5 2.5h1.5" }, { r: "swing", d: 0.1, a: 10, o: [8.5, 6] }],
    ["path", { d: "M5.5 9h.01" }, { r: "wobble", a: 4, o: [12, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.25 6.5L7.5 6.5L7.5 10.25L7.63 10.63L8 11.38L9.13 12.5L10.25 13L12.75 13L13.38 12.5L13.5 11.75L12.75 11L10.75 11L10.13 10.75L9.75 10.38L9.5 9.75L9.5 6.5L16.25 6.5L16.38 6.63L17.25 6.75L18 7.13L18.88 8L19.25 8.75L19.38 9.63L19.5 9.75L19.5 19L18.5 19L18.5 16.25L17.75 15.5L12.25 15.5L11.5 16.25L11.5 19L10.5 19L10.5 14.25L9.75 13.5L9.25 13.5L8.63 14L8.5 14.25L8.5 15L4 17.75L4 9.75L4.13 9.63L4.13 9.13L4.63 8L5.5 7.13L6.25 6.75L7.13 6.63Z",
      },
      { r: "wobble", a: 4, o: [12, 20] },
    ],
    ["path", { d: "M3 18.5V10a4.5 4.5 0 0 1 4.5-4.5h8.5a4.5 4.5 0 0 1 4.5 4.5V20h-3v-3.5h-5V20h-3v-5.5", fill: "none" }, { r: "wobble", a: 4, o: [12, 20] }],
    ["path", { d: "M8.5 5.5v4a2.5 2.5 0 0 0 2.5 2.5h1.5" }, { r: "swing", d: 0.1, a: 10, o: [8.5, 6] }, "cut"],
    ["path", { d: "M5.5 9h.01" }, { r: "wobble", a: 4, o: [12, 20] }, "cut"],
  ],
});
