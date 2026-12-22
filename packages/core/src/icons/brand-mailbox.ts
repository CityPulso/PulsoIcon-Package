import { icon } from "../icon.js";

// Drawn after Simple Icons "mailbox" (CC0-1.0). mailbox is a trademark of its owner.
export const BrandMailbox = icon("BrandMailbox", "brand-mailbox", {
  nodes: [
    ["path", { d: "M6.13 11.63L11.63 6.13L9.37 3.87L3.87 9.37z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M12.37 6.13L17.87 11.63L20.13 9.37L14.63 3.87z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M17.87 12.37L12.37 17.87L14.63 20.13L20.13 14.63z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M11.63 17.87L6.13 12.37L3.87 14.63L9.37 20.13z" }, { r: "spin", a: 90, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.38 5.25L10.25 6.13L6.13 10.25L5.25 9.38Z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M14.63 5.25L18.75 9.38L17.88 10.25L13.75 6.13Z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M12 7.25L16.75 12L12 16.75L7.25 12Z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M6.13 13.75L10.25 17.88L9.38 18.75L5.25 14.63Z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M17.88 13.75L18.75 14.63L14.63 18.75L13.75 17.88Z" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M6.13 11.63L11.63 6.13L9.37 3.87L3.87 9.37z", fill: "none" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M6.3 11.46L11.46 6.3" }, { r: "spin", a: 90, o: [12, 12] }, "cut"],
    ["path", { d: "M12.37 6.13L17.87 11.63L20.13 9.37L14.63 3.87z", fill: "none" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M12.54 6.3L17.7 11.46" }, { r: "spin", a: 90, o: [12, 12] }, "cut"],
    ["path", { d: "M17.87 12.37L12.37 17.87L14.63 20.13L20.13 14.63z", fill: "none" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M17.7 12.54L12.54 17.7" }, { r: "spin", a: 90, o: [12, 12] }, "cut"],
    ["path", { d: "M11.63 17.87L6.13 12.37L3.87 14.63L9.37 20.13z", fill: "none" }, { r: "spin", a: 90, o: [12, 12] }],
    ["path", { d: "M11.46 17.7L6.3 12.54" }, { r: "spin", a: 90, o: [12, 12] }, "cut"],
  ],
});
