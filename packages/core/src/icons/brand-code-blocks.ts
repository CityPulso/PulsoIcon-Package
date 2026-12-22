import { icon } from "../icon.js";

// Drawn after Simple Icons "codeblocks" (CC0-1.0). Code::Blocks is a trademark of its owner.
export const BrandCodeBlocks = icon("BrandCodeBlocks", "brand-code-blocks", {
  svg: { r: "spin", a: 90 },
  nodes: [
    ["path", { d: "M12 3.5l3 3-3 3-3-3z" }],
    ["path", { d: "M17.5 9l3 3-3 3-3-3z" }],
    ["path", { d: "M12 14.5l3 3-3 3-3-3z" }],
    ["path", { d: "M6.5 9l3 3-3 3-3-3z" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 4.88L13.63 6.5L12 8.13L10.38 6.5Z" }],
    ["path", { d: "M6.5 10.38L8.13 12L6.5 13.63L4.88 12Z" }],
    ["path", { d: "M17.5 10.38L19.13 12L17.5 13.63L15.88 12Z" }],
    ["path", { d: "M12 15.88L13.63 17.5L12 19.13L10.38 17.5Z" }],
    ["path", { d: "M12 3.5l3 3-3 3-3-3z", fill: "none" }],
    ["path", { d: "M17.5 9l3 3-3 3-3-3z", fill: "none" }],
    ["path", { d: "M12 14.5l3 3-3 3-3-3z", fill: "none" }],
    ["path", { d: "M6.5 9l3 3-3 3-3-3z", fill: "none" }],
  ],
});
