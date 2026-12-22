import { icon } from "../icon.js";

// Adapted from Tabler Icons "sun-arrow-up" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SunArrowUp = icon("SunArrowUp", "sun-arrow-up", {
  nodes: [
    ["path", { d: "M12 3v1.5" }, { r: "spin", a: 45, o: [12, 12] }],
    ["path", { d: "M12 19.5v1.5" }, { r: "spin", a: 45, o: [12, 12] }],
    ["path", { d: "M3 12h1.5" }, { r: "spin", a: 45, o: [12, 12] }],
    ["path", { d: "M19.5 12h1.5" }, { r: "spin", a: 45, o: [12, 12] }],
    ["path", { d: "M5.6 5.6l1 1" }, { r: "spin", a: 45, o: [12, 12] }],
    ["path", { d: "M18.4 5.6l-1 1" }, { r: "spin", a: 45, o: [12, 12] }],
    ["path", { d: "M18.4 18.4l-1 -1" }, { r: "spin", a: 45, o: [12, 12] }],
    ["path", { d: "M5.6 18.4l1 -1" }, { r: "spin", a: 45, o: [12, 12] }],
    ["path", { d: "M12 8v8" }, { r: "slide", y: -1, a: 1.5 }],
    ["path", { d: "M9 11l3 -3l3 3" }, { r: "slide", y: -1, a: 1.5 }],
  ],
});
