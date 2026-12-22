import { icon } from "../icon.js";

export const WalletMinimal = icon("WalletMinimal", "wallet-minimal", {
  nodes: [
    ["path", { d: "M17 14h.01" }, { r: "pop", d: 0.1, o: [17.005, 14] }],
    ["path", { d: "M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14" }, { r: "jelly", a: 0.06, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.88 4L15.75 4L9.75 6L6.75 6L6.13 6.5L6 7.25L6.75 8L19.13 8L19.5 8.13L19.88 8.5L20 8.88L20 19.13L19.88 19.5L19.5 19.88L19.13 20L4.88 20L4.5 19.88L4.13 19.5L4 19.13L4 4.88L4.13 4.5L4.5 4.13Z",
      },
      { r: "jelly", a: 0.06, o: [12, 12] },
    ],
    ["path", { d: "M17 14h.01" }, { r: "pop", d: 0.1, o: [17.005, 14] }, "cut"],
    ["path", { d: "M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14", fill: "none" }, { r: "jelly", a: 0.06, o: [12, 12] }],
    ["path", { d: "M7 7L10.5 7" }, { r: "jelly", a: 0.06, o: [12, 12] }, "cut"],
  ],
});
