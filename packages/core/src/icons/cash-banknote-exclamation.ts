import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-banknote-exclamation" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashBanknoteExclamation = icon("CashBanknoteExclamation", "cash-banknote-exclamation", {
  nodes: [
    ["path", { d: "M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }],
    ["path", { d: "M15 18h-10c-1.105 0 -2 -.895 -2 -2v-8c0 -1.105 .895 -2 2 -2h14c1.105 0 2 .895 2 2v4.535" }],
    ["path", { d: "M18 12h.01" }],
    ["path", { d: "M6 12h.01" }],
    ["path", { d: "M19 16v3" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.3, o: [19, 22] }],
  ],
});
