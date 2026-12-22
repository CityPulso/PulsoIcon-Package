import { icon } from "../icon.js";

// Drawn after Simple Icons "rocksdb" (CC-BY-4.0). RocksDB is a trademark of its owner.

export const BrandRocksdb = icon("BrandRocksdb", "brand-rocksdb", {
  nodes: [
    ["path", { d: "M2.5 12.5c2.5 0 4.5-3 8-3h4c1.5 0 2.5-1.5 4-2.5h2l.5 1.5-1.5.5-2 2.5c-1 1.5-3 2-5 2l1 3-2 .5-1.5-3H8.5l-3 3.5-1.5-1 2-3" }, { r: "float", a: 1.5 }],
    ["path", { d: "M13 21l3-3.5 2 1 2-2.5 1.5 1V21z" }, { r: "rise", d: 0.1, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M20.13 17.38L20.5 17.5L20.5 20L15.13 20L16.25 18.75L17.63 19.5L18.5 19.38L19.75 18Z" }, { r: "rise", d: 0.1, a: 1 }],
    [
      "path",
      { d: "M2.5 12.5c2.5 0 4.5-3 8-3h4c1.5 0 2.5-1.5 4-2.5h2l.5 1.5-1.5.5-2 2.5c-1 1.5-3 2-5 2l1 3-2 .5-1.5-3H8.5l-3 3.5-1.5-1 2-3", fill: "none" },
      { r: "float", a: 1.5 },
    ],
    ["path", { d: "M13 21l3-3.5 2 1 2-2.5 1.5 1V21z", fill: "none" }, { r: "rise", d: 0.1, a: 1 }],
  ],
});
