import { icon } from "../icon.js";

// Adapted from Tabler Icons "file-eye" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FileEye = icon("FileEye", "file-eye", {
  nodes: [
    ["path", { d: "M14 3v4a1 1 0 0 0 1 1h4" }],
    ["path", { d: "M11 21h-4a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v4" }],
    ["path", { d: "M22 18.5c-1.2 2 -2.5 3 -4.5 3s-3.3 -1 -4.5 -3c1.2 -2 2.5 -3 4.5 -3s3.3 1 4.5 3" }, { r: "blink", o: [17.5, 18.5] }],
    ["path", { d: "M17.5 18.5v.01" }, { r: "blink", o: [17.5, 18.5] }],
  ],
});
