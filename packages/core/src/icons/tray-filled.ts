import { icon } from "../icon.js";

// Adapted from Tabler Icons "tray-filled" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TrayFilled = icon("TrayFilled", "tray-filled", {
  nodes: [
    ["path", { d: "M3 13l3.1 -7.4a1 1 0 0 1 .9 -.6h10a1 1 0 0 1 .9 .6l3.1 7.4v5a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-5" }],
    ["path", { d: "M3 13h4l2 2h6l2 -2h4" }],
    ["path", { d: "M9 8h6" }, { r: "drop", a: 3 }],
    ["path", { d: "M9 11h6" }, { r: "drop", d: 0.1, a: 3 }],
  ],
});
