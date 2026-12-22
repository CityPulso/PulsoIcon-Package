import { icon } from "../icon.js";

// Adapted from Tabler Icons "users-exclamation" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const UsersExclamation = icon("UsersExclamation", "users-exclamation", {
  nodes: [
    ["path", { d: "M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" }],
    ["path", { d: "M3 21v-2c0 -2.209 1.791 -4 4 -4h4c2.209 0 4 1.791 4 4v2" }],
    ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75" }],
    ["path", { d: "M19 16v3" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.3, o: [19, 22] }],
  ],
});
