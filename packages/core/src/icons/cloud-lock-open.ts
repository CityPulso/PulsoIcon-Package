import { icon } from "../icon.js";

// Adapted from Tabler Icons "cloud-lock-open" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CloudLockOpen = icon("CloudLockOpen", "cloud-lock-open", {
  nodes: [
    [
      "path",
      {
        d: "M19 18a3.5 3.5 0 0 0 0 -7h-1c.397 -1.768 -.285 -3.593 -1.788 -4.787c-1.503 -1.193 -3.6 -1.575 -5.5 -1s-3.315 2.019 -3.712 3.787c-2.199 -.088 -4.155 1.326 -4.666 3.373c-.512 2.047 .564 4.154 2.566 5.027",
      },
      { r: "float", a: 1 },
    ],
    ["path", { d: "M8 16a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1l0 -3" }],
    ["path", { d: "M10 15v-2a2 2 0 0 1 3.736 -1" }, { r: "lift", y: -1, a: -12, o: [10, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M11.63 6L13.38 6L14.63 6.38L15.63 7L16.38 7.88L8.63 7.88L9.75 6.75L10.38 6.38Z" }, { r: "float", a: 1 }],
    ["path", { d: "M4.75 10.63L4.88 10.63L4.88 16.25L3.88 15.38L3.5 14.75L3.25 13.88L3.38 12.38L3.88 11.38Z" }, { r: "float", a: 1 }],
    ["path", { d: "M19.13 12.13L20 12.25L20.75 12.75L21.25 13.5L21.38 14.38L21.5 14.5L21.38 14.63L21.25 15.5L20.75 16.25L19.63 16.88L19.13 16.88Z" }, { r: "float", a: 1 }],
    [
      "path",
      {
        d: "M19 18a3.5 3.5 0 0 0 0 -7h-1c.397 -1.768 -.285 -3.593 -1.788 -4.787c-1.503 -1.193 -3.6 -1.575 -5.5 -1s-3.315 2.019 -3.712 3.787c-2.199 -.088 -4.155 1.326 -4.666 3.373c-.512 2.047 .564 4.154 2.566 5.027",
        fill: "none",
      },
      { r: "float", a: 1 },
    ],
    ["path", { d: "M8 16a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1l0 -3" }],
    ["path", { d: "M10 15v-2a2 2 0 0 1 3.736 -1", fill: "none" }, { r: "lift", y: -1, a: -12, o: [10, 15] }],
  ],
});
