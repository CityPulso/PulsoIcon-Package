import { icon } from "../icon.js";

// Drawn after Phosphor Icons "cheers" (MIT, Copyright (c) 2023 Phosphor Icons).
export const Cheers = icon("Cheers", "cheers", {
  nodes: [
    ["path", { d: "M6.09 4.35L10.91 5.65L8.69 11.26A1.8 1.8 0 0 1 5.21 10.33Z" }, { r: "turn", a: 8, o: [4.8, 19] }],
    ["path", { d: "M6.48 12.53L4.75 19.01M2.33 18.36L7.16 19.65" }, { r: "turn", a: 8, o: [4.8, 19] }],
    ["path", { d: "M13.09 5.65L17.91 4.35L18.79 10.33A1.8 1.8 0 0 1 15.31 11.26Z" }, { r: "turn", a: -8, o: [19.2, 19] }],
    ["path", { d: "M17.52 12.53L19.25 19.01M16.84 19.65L21.67 18.36" }, { r: "turn", a: -8, o: [19.2, 19] }],
    ["path", { d: "M12 2v1.5M8 2l1 1M16 2l-1 1" }, { r: "twinkle", d: 0.25, o: [12, 2.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 5.63L8.5 6.13L9.38 6.25L9.5 6.5L8.38 9.13L7.75 11L7.25 11.5L6.63 11.5L6.25 11.13L6.25 10L6.38 9.88L6.75 6.5Z" }, { r: "turn", a: 8, o: [4.8, 19] }],
    [
      "path",
      { d: "M17 5.63L17.13 5.75L17.5 9L17.63 9.13L17.63 9.88L17.75 10L17.75 11.13L17.38 11.5L16.75 11.5L16.25 11L15.63 9.13L14.5 6.5L14.63 6.25L15.5 6.13Z" },
      { r: "turn", a: -8, o: [19.2, 19] },
    ],
    ["path", { d: "M6.09 4.35L10.91 5.65L8.69 11.26A1.8 1.8 0 0 1 5.21 10.33Z", fill: "none" }, { r: "turn", a: 8, o: [4.8, 19] }],
    ["path", { d: "M6.48 12.53L4.75 19.01M2.33 18.36L7.16 19.65", fill: "none" }, { r: "turn", a: 8, o: [4.8, 19] }],
    ["path", { d: "M13.09 5.65L17.91 4.35L18.79 10.33A1.8 1.8 0 0 1 15.31 11.26Z", fill: "none" }, { r: "turn", a: -8, o: [19.2, 19] }],
    ["path", { d: "M17.52 12.53L19.25 19.01M16.84 19.65L21.67 18.36", fill: "none" }, { r: "turn", a: -8, o: [19.2, 19] }],
    ["path", { d: "M12 2v1.5M8 2l1 1M16 2l-1 1", fill: "none" }, { r: "twinkle", d: 0.25, o: [12, 2.5] }],
  ],
});
