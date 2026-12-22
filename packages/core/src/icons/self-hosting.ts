import { icon } from "../icon.js";

// Adapted from Tabler Icons "self-hosting" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SelfHosting = icon("SelfHosting", "self-hosting", {
  nodes: [
    ["path", { d: "M4 11h-2l10 -9l10 9h-2" }],
    ["path", { d: "M4 11v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-9" }],
    ["path", { d: "M9 9h6a2 2 0 0 1 2 2v1a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2v-1a2 2 0 0 1 2 -2" }],
    ["path", { d: "M9 14h6a2 2 0 0 1 2 2v1a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2v-1a2 2 0 0 1 2 -2" }],
    ["path", { d: "M9.75 11.5h.01" }, { r: "flicker" }],
    ["path", { d: "M13 11.5h1.25" }, { r: "growX", d: 0.1, o: [13, 11.5] }],
    ["path", { d: "M9.75 16.5h.01" }, { r: "flicker", d: 0.15 }],
    ["path", { d: "M13 16.5h1.25" }, { r: "growX", d: 0.25, o: [13, 16.5] }],
  ],
});
