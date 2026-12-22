import { icon } from "../icon.js";

// Drawn after Simple Icons "phpmyadmin" (CC0-1.0). phpMyAdmin is a trademark of its owner.

export const BrandPhpmyadmin = icon("BrandPhpmyadmin", "brand-phpmyadmin", {
  nodes: [
    ["path", { d: "M12.5 3c3 3.5 5 7.5 6 11h-6z" }, { r: "sway", a: 5, o: [12, 15] }],
    ["path", { d: "M10.5 6c-2.5 2.5-3.5 5.5-4 8h4z" }, { r: "sway", a: 5, o: [12, 15] }],
    ["path", { d: "M3 17c5 1.5 12 1.5 19-1" }, { r: "float", a: 1 }],
    ["path", { d: "M6 20.5c4 .5 8 .2 12.5-1" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13.5 5.88L14.88 8L16.38 11L17.13 13L13.5 13Z" }, { r: "sway", a: 5, o: [12, 15] }],
    ["path", { d: "M9.5 8.88L9.5 13L7.75 13L8.38 11Z" }, { r: "sway", a: 5, o: [12, 15] }],
    ["path", { d: "M12.5 3c3 3.5 5 7.5 6 11h-6z", fill: "none" }, { r: "sway", a: 5, o: [12, 15] }],
    ["path", { d: "M12.5 13.25L12.5 6.25" }, { r: "sway", a: 5, o: [12, 15] }, "cut"],
    ["path", { d: "M10.5 6c-2.5 2.5-3.5 5.5-4 8h4z", fill: "none" }, { r: "sway", a: 5, o: [12, 15] }],
    ["path", { d: "M10.5 13.25L10.5 8.5" }, { r: "sway", a: 5, o: [12, 15] }, "cut"],
    ["path", { d: "M3 17c5 1.5 12 1.5 19-1", fill: "none" }, { r: "float", a: 1 }],
    ["path", { d: "M6 20.5c4 .5 8 .2 12.5-1", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
