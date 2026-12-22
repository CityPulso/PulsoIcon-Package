import { icon } from "../icon.js";

// Drawn after Simple Icons "googlemeet" (CC0-1.0). Google Meet is a trademark of its owner.

export const BrandGoogleMeet = icon("BrandGoogleMeet", "brand-google-meet", {
  nodes: [
    ["path", { d: "M7 6h6.5A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 16.5V10z" }, { r: "press", a: 0.06, o: [9, 12] }],
    ["path", { d: "M15 10.5l6-4.5v12l-6-4.5" }, { r: "slide", x: 1, y: 0, a: 1, d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7.38 7L13.63 7L14 7.38L14 16.63L13.63 17L4.38 17L4 16.63L4 10.38Z" }, { r: "press", a: 0.06, o: [9, 12] }],
    ["path", { d: "M20 8L20 16L16 13L16 11Z" }, { r: "slide", x: 1, y: 0, a: 1, d: 0.1 }],
    ["path", { d: "M7 6h6.5A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 16.5V10z", fill: "none" }, { r: "press", a: 0.06, o: [9, 12] }],
    ["path", { d: "M15 9.25L15 14.75" }, { r: "press", a: 0.06, o: [9, 12] }, "cut"],
    ["path", { d: "M15 10.5l6-4.5v12l-6-4.5", fill: "none" }, { r: "slide", x: 1, y: 0, a: 1, d: 0.1 }],
    ["path", { d: "M15 10.5L15.8 9.9" }, { r: "slide", x: 1, y: 0, a: 1, d: 0.1 }, "cut"],
    ["path", { d: "M15.8 14.1L15 13.5" }, { r: "slide", x: 1, y: 0, a: 1, d: 0.1 }, "cut"],
  ],
});
