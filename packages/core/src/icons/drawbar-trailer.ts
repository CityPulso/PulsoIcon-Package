import { icon } from "../icon.js";

// Adapted from Tabler Icons "drawbar-trailer" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DrawbarTrailer = icon("DrawbarTrailer", "drawbar-trailer", {
  nodes: [
    ["path", { d: "M4 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "roll", x: 1, a: 1.5, o: [6, 17] }],
    ["path", { d: "M12 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "roll", x: 1, a: 1.5, o: [14, 17] }],
    ["path", { d: "M4 17h-2v-10a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v10h-2" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M8 17h4" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M18 17l2 -1h2" }, { r: "slide", x: 1, a: 1.5 }],
  ],
});
