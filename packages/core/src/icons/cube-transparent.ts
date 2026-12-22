import { icon } from "../icon.js";

// Drawn after Phosphor Icons "cube-transparent" (MIT, Copyright (c) 2023 Phosphor Icons).

export const CubeTransparent = icon("CubeTransparent", "cube-transparent", {
  nodes: [
    ["path", { d: "M3 7h14v14H3z" }, { r: "press", a: 0.04, o: [10, 14] }],
    ["path", { d: "M7 3h14v14H7z" }, { r: "draw", d: 0.1 }],
    ["path", { d: "m3 7 4-4" }, { r: "draw", d: 0.2 }],
    ["path", { d: "m17 7 4-4" }, { r: "draw", d: 0.2 }],
    ["path", { d: "m3 21 4-4" }, { r: "draw", d: 0.2 }],
    ["path", { d: "m17 21 4-4" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8 4L18.63 4L16.63 6L8 6Z" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M20 5.38L20 16L18 16L18 7.38Z" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M4 8L6 8L6 16.63L4 18.63Z" }, { r: "press", a: 0.04, o: [10, 14] }],
    ["path", { d: "M8 8L16 8L16 16L8 16Z" }, { r: "press", a: 0.04, o: [10, 14] }],
    ["path", { d: "M7.38 18L16 18L16 20L5.38 20Z" }, { r: "press", a: 0.04, o: [10, 14] }],
    ["path", { d: "M3 7h14v14H3z", fill: "none" }, { r: "press", a: 0.04, o: [10, 14] }],
    ["path", { d: "M3.75 7L4.75 7" }, { r: "press", a: 0.04, o: [10, 14] }, "cut"],
    ["path", { d: "M7.25 7L17 7L17 16.75" }, { r: "press", a: 0.04, o: [10, 14] }, "cut"],
    ["path", { d: "M17 19.25L17 20.25" }, { r: "press", a: 0.04, o: [10, 14] }, "cut"],
    ["path", { d: "M7 3h14v14H7z", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M20.25 17L19.25 17" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M16.75 17L7 17L7 7.25" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M7 4.75L7 3.75" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "m3 7 4-4", fill: "none" }, { r: "draw", d: 0.2 }],
    ["path", { d: "m17 7 4-4" }, { r: "draw", d: 0.2 }, "line"],
    ["path", { d: "m3 21 4-4" }, { r: "draw", d: 0.2 }, "line"],
    ["path", { d: "m17 21 4-4", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
