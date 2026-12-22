import { icon } from "../icon.js";

// Adapted from Tabler Icons "qr-code-frame" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const QrCodeFrame = icon("QrCodeFrame", "qr-code-frame", {
  nodes: [
    ["path", { d: "M4 7v-1a2 2 0 0 1 2 -2h2" }, { r: "pulse", o: [12, 12] }],
    ["path", { d: "M4 17v1a2 2 0 0 0 2 2h2" }, { r: "pulse", o: [12, 12] }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v1" }, { r: "pulse", o: [12, 12] }],
    ["path", { d: "M16 20h2a2 2 0 0 0 2 -2v-1" }, { r: "pulse", o: [12, 12] }],
    ["path", { d: "M7.5 7.5h2.5v2.5h-2.5l0 -2.5" }, { r: "pop", d: 0.05, o: [8.75, 8.75] }],
    ["path", { d: "M14 7.5h2.5v2.5h-2.5l0 -2.5" }, { r: "pop", d: 0.1, o: [15.25, 8.75] }],
    ["path", { d: "M7.5 14h2.5v2.5h-2.5l0 -2.5" }, { r: "pop", d: 0.15, o: [8.75, 15.25] }],
    ["path", { d: "M14 14v2.5h2.5" }, { r: "pop", d: 0.2, o: [15.25, 15.25] }],
  ],
});
