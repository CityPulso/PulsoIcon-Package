import { icon } from "../icon.js";

// Adapted from Tabler Icons "file-text-exclamation" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FileTextExclamation = icon("FileTextExclamation", "file-text-exclamation", {
  nodes: [
    ["path", { d: "M14 3v4a1 1 0 0 0 1 1h4" }],
    ["path", { d: "M15.126 21h-8.126c-1.105 0 -2 -.895 -2 -2v-14c0 -1.105 .895 -2 2 -2h7l5 5l0 4" }],
    ["path", { d: "M9 9l1 0" }],
    ["path", { d: "M9 13l6 0" }],
    ["path", { d: "M9 17h6" }],
    ["path", { d: "M19 16v3" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.3, o: [19, 22] }],
  ],
});
