import { icon } from "../icon.js";

// Adapted from Tabler Icons "api-book" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ApiBook = icon("ApiBook", "api-book", {
  nodes: [
    ["path", { d: "M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5" }],
    ["path", { d: "M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0" }],
    ["path", { d: "M3 6v13" }],
    ["path", { d: "M12 6v13" }],
    ["path", { d: "M21 6v6" }],
    ["path", { d: "M17.001 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M19.001 15.5v1.5" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M19.001 21v1.5" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M22.032 17.25l-1.299 .75" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M17.27 20l-1.3 .75" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M15.97 17.25l1.3 .75" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M20.733 20l1.3 .75" }, { r: "spin", a: 180, o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7.5 5.75L7.63 5.88L9.38 6L11 6.63L11 17.38L9.88 17L8.13 16.88L8 16.75L5.88 16.88L4 17.38L4 6.63L5.63 6L7.38 5.88Z" }],
    ["path", { d: "M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5", fill: "none" }],
    ["path", { d: "M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0", fill: "none" }],
    ["path", { d: "M3 6v13", fill: "none" }],
    ["path", { d: "M12 6v13", fill: "none" }],
    ["path", { d: "M21 6v6", fill: "none" }],
    ["path", { d: "M17.001 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M19.001 15.5v1.5", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M19.001 21v1.5", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M22.032 17.25l-1.299 .75", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M17.27 20l-1.3 .75", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M15.97 17.25l1.3 .75", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
    ["path", { d: "M20.733 20l1.3 .75", fill: "none" }, { r: "spin", a: 180, o: [19, 19] }],
  ],
});
