import { icon } from "../icon.js";

// Drawn after Phosphor Icons "synagogue" (MIT, Copyright (c) 2023 Phosphor Icons).
export const Synagogue = icon("Synagogue", "synagogue", {
  nodes: [
    ["path", { d: "M2 21h20" }, { r: "growX", o: [12, 21] }],
    ["path", { d: "M3 21V9l2-3 2 3v12" }, { r: "rise", a: 2, o: [5, 14] }],
    ["path", { d: "M17 21V9l2-3 2 3v12" }, { r: "rise", d: 0.06, a: 2, o: [19, 14] }],
    ["path", { d: "M5 6V3" }, { r: "pop", d: 0.25, o: [5, 4.5] }],
    ["path", { d: "M19 6V3" }, { r: "pop", d: 0.3, o: [19, 4.5] }],
    ["path", { d: "m7 14 5-5 5 5" }, { r: "pop", d: 0.15, o: [12, 11.5] }],
    ["path", { d: "M10 21v-3a2 2 0 0 1 4 0v3" }, { r: "grow", d: 0.2, o: [12, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 7.75L6 9.38L6 20L4 20L4 9.38Z" }, { r: "rise", a: 2, o: [5, 14] }],
    ["path", { d: "M19 7.75L20 9.38L20 20L18 20L18 9.38Z" }, { r: "rise", d: 0.06, a: 2, o: [19, 14] }],
    [
      "path",
      {
        d: "M12 10.38L16 14.38L16 20L15 20L15 17.5L14.88 17.38L14.88 17L14.38 16.13L13.5 15.38L12.5 15L11 15.13L10.13 15.63L9.63 16.13L9.13 17L9.13 17.38L9 17.5L9 20L8 20L8 14.38Z",
      },
      { r: "pop", d: 0.15, o: [12, 11.5] },
    ],
    ["path", { d: "M12 17L12.63 17.25L12.88 17.63L13 18L13 20L11 20L11 18L11.25 17.38Z" }, { r: "grow", d: 0.2, o: [12, 21] }],
    ["path", { d: "M2 21h20", fill: "none" }, { r: "growX", o: [12, 21] }],
    ["path", { d: "M3 21V9l2-3 2 3v12", fill: "none" }, { r: "rise", a: 2, o: [5, 14] }],
    ["path", { d: "M7 12.25L7 20.5" }, { r: "rise", a: 2, o: [5, 14] }, "cut"],
    ["path", { d: "M17 21V9l2-3 2 3v12", fill: "none" }, { r: "rise", d: 0.06, a: 2, o: [19, 14] }],
    ["path", { d: "M17 20.5L17 12.25" }, { r: "rise", d: 0.06, a: 2, o: [19, 14] }, "cut"],
    ["path", { d: "M5 6V3", fill: "none" }, { r: "pop", d: 0.25, o: [5, 4.5] }],
    ["path", { d: "M19 6V3", fill: "none" }, { r: "pop", d: 0.3, o: [19, 4.5] }],
    ["path", { d: "m7 14 5-5 5 5", fill: "none" }, { r: "pop", d: 0.15, o: [12, 11.5] }],
    ["path", { d: "M7 14L7.86 13.14" }, { r: "pop", d: 0.15, o: [12, 11.5] }, "cut"],
    ["path", { d: "M16.14 13.14L17 14" }, { r: "pop", d: 0.15, o: [12, 11.5] }, "cut"],
    ["path", { d: "M10 21v-3a2 2 0 0 1 4 0v3" }, { r: "grow", d: 0.2, o: [12, 21] }, "cut"],
  ],
});
