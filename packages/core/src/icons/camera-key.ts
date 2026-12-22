import { icon } from "../icon.js";

// Adapted from Tabler Icons "camera-key" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CameraKey = icon("CameraKey", "camera-key", {
  nodes: [
    [
      "path",
      {
        d: "M10.127 20h-5.127c-1.105 0 -2 -.895 -2 -2v-9c0 -1.105 .895 -2 2 -2h1c1.105 0 2 -.895 2 -2c0 -.552 .448 -1 1 -1h6c.552 0 1 .448 1 1c0 1.105 .895 2 2 2h1c1.105 0 2 .895 2 2v2.085",
      },
    ],
    ["path", { d: "M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }],
    ["path", { d: "M17 20l-1 -1" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M18.586 18.414a2 2 0 0 0 2.828 -2.828a2 2 0 1 0 -2.828 2.828" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M14 21l1 1l3.5 -3.5" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
  ],
});
