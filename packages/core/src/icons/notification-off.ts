import { icon } from "../icon.js";

// Adapted from Tabler Icons "notification-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const NotificationOff = icon("NotificationOff", "notification-off", {
  nodes: [
    ["path", { d: "M6.154 6.187a2 2 0 0 0 -1.154 1.813v9a2 2 0 0 0 2 2h9a2 2 0 0 0 1.811 -1.151" }, { r: "press", o: [11, 13] }],
    ["path", { d: "M14 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "pop", o: [17, 7] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M17 5L18.13 5.38L18.63 5.88L19 7L18.63 8.13L18.13 8.63L17 9L15.88 8.63L15.38 8.13L15 7L15.38 5.88L15.88 5.38Z" }, { r: "pop", o: [17, 7] }],
    ["path", { d: "M6.13 7.5L16.5 17.88L16.13 18L6.88 18L6.5 17.88L6.13 17.5L6 17.13L6 7.88Z" }, { r: "press", o: [11, 13] }],
    ["path", { d: "M6.154 6.187a2 2 0 0 0 -1.154 1.813v9a2 2 0 0 0 2 2h9a2 2 0 0 0 1.811 -1.151", fill: "none" }, { r: "press", o: [11, 13] }],
    ["path", { d: "M14 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "pop", o: [17, 7] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
