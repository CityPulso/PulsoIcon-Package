import { icon } from "../icon.js";

// Adapted from Tabler Icons "tax-euro" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TaxEuro = icon("TaxEuro", "tax-euro", {
  text: true,
  nodes: [
    [
      "path",
      { d: "M8.487 21h7.026a4 4 0 0 0 3.808 -5.224l-1.706 -5.306a5 5 0 0 0 -4.76 -3.47h-1.71a5 5 0 0 0 -4.76 3.47l-1.706 5.306a4 4 0 0 0 3.808 5.224" },
      { r: "swing", a: 5, o: [12, 7] },
    ],
    ["path", { d: "M15 3q -1 4 -3 4t -3 -4l6 0" }, { r: "swing", a: 5, o: [12, 7] }],
    ["path", { d: "M12 14h-3" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M14 11.172a3 3 0 1 0 0 5.656" }, { r: "draw", d: 0.1 }],
  ],
  // Filled as a drawing: its closed shapes are bodies, not letters.
  solid: [
    [
      "path",
      { d: "M8.487 21h7.026a4 4 0 0 0 3.808 -5.224l-1.706 -5.306a5 5 0 0 0 -4.76 -3.47h-1.71a5 5 0 0 0 -4.76 3.47l-1.706 5.306a4 4 0 0 0 3.808 5.224" },
      { r: "swing", a: 5, o: [12, 7] },
    ],
    ["path", { d: "M15 3q -1 4 -3 4t -3 -4l6 0" }, { r: "swing", a: 5, o: [12, 7] }],
    ["path", { d: "M12 14h-3" }, { r: "draw", d: 0.3 }, "line"],
    ["path", { d: "M14 11.172a3 3 0 1 0 0 5.656" }, { r: "draw", d: 0.1 }, "line"],
  ],
});
