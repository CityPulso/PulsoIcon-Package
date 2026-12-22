import { icon } from "../icon.js";

// Drawn after Simple Icons "icinga" (CC0-1.0). Icinga is a trademark of its owner.

export const BrandIcinga = icon("BrandIcinga", "brand-icinga", {
  nodes: [
    ["circle", { cx: "11.5", cy: "12.5", r: "3" }, { r: "pulse", a: 0.15, o: [11.5, 12.5] }],
    ["path", { d: "M12.64 9.73L14.24 5.85" }, { r: "draw", d: 0 }],
    ["circle", { cx: "15", cy: "4", r: "2" }, { r: "pop", d: 0.15, o: [15, 4] }],
    ["path", { d: "M14.39 11.7L19.05 10.4" }, { r: "draw", d: 0.05 }],
    ["circle", { cx: "20.5", cy: "10", r: "1.5" }, { r: "pop", d: 0.21, o: [20.5, 10] }],
    ["path", { d: "M9.46 14.7L6.36 18.03" }, { r: "draw", d: 0.1 }],
    ["circle", { cx: "5", cy: "19.5", r: "2" }, { r: "pop", d: 0.27, o: [5, 19.5] }],
    ["path", { d: "M8.93 10.96L4 8" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M4 8h.01" }, { r: "pop", d: 0.33, o: [4, 8] }],
    ["path", { d: "M13.62 14.62L17.5 18.5" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M17.5 18.5h.01" }, { r: "pop", d: 0.39, o: [17.5, 18.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M15 3L15.63 3.25L16 4L15.75 4.63L15 5L14.38 4.75L14 4L14.25 3.38Z" }, { r: "pop", d: 0.15, o: [15, 4] }],
    [
      "path",
      { d: "M11.5 10.5L12.63 10.88L13.13 11.38L13.5 12.5L13.13 13.63L12.63 14.13L11.5 14.5L10.38 14.13L9.88 13.63L9.5 12.5L9.88 11.38L10.38 10.88Z" },
      { r: "pulse", a: 0.15, o: [11.5, 12.5] },
    ],
    ["path", { d: "M5 18.5L5.63 18.75L6 19.5L5.75 20.13L5 20.5L4.38 20.25L4 19.5L4.25 18.88Z" }, { r: "pop", d: 0.27, o: [5, 19.5] }],
    ["circle", { cx: "11.5", cy: "12.5", r: "3", fill: "none" }, { r: "pulse", a: 0.15, o: [11.5, 12.5] }],
    ["path", { d: "M12.64 9.73L14.24 5.85", fill: "none" }, { r: "draw", d: 0 }],
    ["circle", { cx: "15", cy: "4", r: "2", fill: "none" }, { r: "pop", d: 0.15, o: [15, 4] }],
    ["path", { d: "M14.39 11.7L19.05 10.4", fill: "none" }, { r: "draw", d: 0.05 }],
    ["circle", { cx: "20.5", cy: "10", r: "1.5", fill: "none" }, { r: "pop", d: 0.21, o: [20.5, 10] }],
    ["path", { d: "M9.46 14.7L6.36 18.03", fill: "none" }, { r: "draw", d: 0.1 }],
    ["circle", { cx: "5", cy: "19.5", r: "2", fill: "none" }, { r: "pop", d: 0.27, o: [5, 19.5] }],
    ["path", { d: "M8.93 10.96L4 8", fill: "none" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M4 8h.01", fill: "none" }, { r: "pop", d: 0.33, o: [4, 8] }],
    ["path", { d: "M13.62 14.62L17.5 18.5", fill: "none" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M17.5 18.5h.01", fill: "none" }, { r: "pop", d: 0.39, o: [17.5, 18.5] }],
  ],
});
