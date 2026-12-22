import { icon } from "../icon.js";

// Adapted from Tabler Icons "calendar-key" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CalendarKey = icon("CalendarKey", "calendar-key", {
  nodes: [
    ["path", { d: "M10 21h-4c-1.105 0 -2 -.895 -2 -2v-12c0 -1.105 .895 -2 2 -2h12c1.105 0 2 .895 2 2v4.001" }],
    ["path", { d: "M16 3v4" }],
    ["path", { d: "M8 3v4" }],
    ["path", { d: "M4 11h16" }],
    ["path", { d: "M11 15h1" }],
    ["path", { d: "M12 15v2.535" }],
    ["path", { d: "M17 20l-1 -1" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M18.586 18.414a2 2 0 0 0 2.828 -2.828a2 2 0 1 0 -2.828 2.828" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M14 21l1 1l3.5 -3.5" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
  ],
});
