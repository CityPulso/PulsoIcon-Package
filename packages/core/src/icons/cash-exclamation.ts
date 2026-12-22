import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-exclamation" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashExclamation = icon("CashExclamation", "cash-exclamation", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M15 19h-7c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v2.535" }],
    ["path", { d: "M15.922 13.445c-.24 -.835 -1.01 -1.445 -1.922 -1.445c-1.105 0 -2 .895 -2 2c0 1.105 .895 2 2 2c.368 0 .713 -.099 1.009 -.273" }],
    ["path", { d: "M19 16v3" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.3, o: [19, 22] }],
  ],
});
