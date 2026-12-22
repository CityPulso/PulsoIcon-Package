import { icon } from "../icon.js";

// Drawn after Simple Icons "apachenifi" (Apache-2.0). Apache NiFi is a trademark of its owner.
export const BrandApacheNifi = icon("BrandApacheNifi", "brand-apache-nifi", {
  nodes: [
    ["path", { d: "M12 21A6.5 6.5 0 0 1 3.5 14.5C3.5 10.5 7 6.5 10 2.5c3 4 6 7.5 6.5 10.5" }, { r: "drop", x: 0, y: -1, a: 3 }],
    ["rect", { x: "13.5", y: "15", width: "7", height: "6", rx: "0.5" }, { r: "pop", d: 0.25, o: [17, 18] }],
    ["path", { d: "M17 15v6M13.5 18h7" }, { r: "pop", d: 0.25, o: [17, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M14.5 16L16 16L16 17L14.5 17Z" }, { r: "pop", d: 0.25, o: [17, 18] }],
    ["path", { d: "M18 16L19.5 16L19.5 17L18 17Z" }, { r: "pop", d: 0.25, o: [17, 18] }],
    ["path", { d: "M14.5 19L16 19L16 20L14.5 20Z" }, { r: "pop", d: 0.25, o: [17, 18] }],
    ["path", { d: "M18 19L19.5 19L19.5 20L18 20Z" }, { r: "pop", d: 0.25, o: [17, 18] }],
    ["path", { d: "M12 21A6.5 6.5 0 0 1 3.5 14.5C3.5 10.5 7 6.5 10 2.5c3 4 6 7.5 6.5 10.5", fill: "none" }, { r: "drop", x: 0, y: -1, a: 3 }],
    ["rect", { x: "13.5", y: "15", width: "7", height: "6", rx: "0.5", fill: "none" }, { r: "pop", d: 0.25, o: [17, 18] }],
    ["path", { d: "M17 15v6M13.5 18h7" }, { r: "pop", d: 0.25, o: [17, 18] }, "line"],
  ],
});
