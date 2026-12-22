import { icon } from "../icon.js";

// Adapted from Tabler Icons "telescope-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TelescopeOff = icon("TelescopeOff", "telescope-off", {
  nodes: [
    ["path", { d: "M6 21l6 -5l6 5" }, { r: "press", o: [12, 21] }],
    ["path", { d: "M12 13v8" }, { r: "press", o: [12, 21] }],
    [
      "path",
      {
        d: "M8.238 8.264l-4.183 2.51c-1.02 .614 -1.357 1.898 -.76 2.906l.165 .28c.52 .88 1.624 1.266 2.605 .91l6.457 -2.34m2.907 -1.055l4.878 -1.77a1.023 1.023 0 0 0 .565 -1.455l-2.62 -4.705a1.087 1.087 0 0 0 -1.447 -.42l-.056 .032l-6.016 3.61",
      },
      { r: "turn", a: -10, o: [12, 13] },
    ],
    ["path", { d: "M14 5l3 5.5" }, { r: "turn", a: -10, o: [12, 13] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
});
