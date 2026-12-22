import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-dropbox" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandDropbox = icon("BrandDropbox", "brand-dropbox", {
  nodes: [
    [
      "path",
      {
        d: "M7.5 10.625l-4.5 -2.813l4.5 -2.812l4.5 2.813m-4.5 2.812l4.5 -2.813m-4.5 2.813l-4.5 2.823l4.5 2.802m0 -5.625l4.5 2.823m0 -5.636l4.5 2.791l4.5 -2.812l-4.5 -2.791l-4.5 2.813m-4.5 8.438l4.5 -2.802m-4.5 2.802v1.123l4.5 2.627l4.5 -2.627v-1.123m-4.5 -2.802l4.5 -2.823l4.5 2.823l-4.5 2.802m-4.5 -2.802l4.5 2.802",
      },
      { r: "jelly", o: [12, 12] },
    ],
  ],
  // Filled as a drawing: its closed shapes are bodies, not letters.
  solid: [
    ["path", { d: "M7.5 10.625l -4.5 -2.813 l 4.5 -2.812 l 4.5 2.813" }, { r: "jelly", o: [12, 12] }],
    ["path", { d: "M7.5 10.625l 4.5 -2.813", fill: "none" }, { r: "jelly", o: [12, 12] }],
    ["path", { d: "M7.5 10.625l -4.5 2.823 l 4.5 2.802", fill: "none" }, { r: "jelly", o: [12, 12] }],
    ["path", { d: "M7.5 10.625l 4.5 2.823", fill: "none" }, { r: "jelly", o: [12, 12] }],
    ["path", { d: "M12 7.812l 4.5 2.791 l 4.5 -2.812 l -4.5 -2.791 l -4.5 2.813" }, { r: "jelly", o: [12, 12] }],
    ["path", { d: "M7.5 16.251l 4.5 -2.802", fill: "none" }, { r: "jelly", o: [12, 12] }],
    ["path", { d: "M7.5 16.251v 1.123 l 4.5 2.627 l 4.5 -2.627 v -1.123", fill: "none" }, { r: "jelly", o: [12, 12] }],
    ["path", { d: "M12 13.449l 4.5 -2.823 l 4.5 2.823 l -4.5 2.802" }, { r: "jelly", o: [12, 12] }],
    ["path", { d: "M12 13.449l 4.5 2.802", fill: "none" }, { r: "jelly", o: [12, 12] }],
  ],
});
